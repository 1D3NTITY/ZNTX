"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import Link from "next/link";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  // Cloudflare erst kontaktieren, wenn jemand das Formular wirklich benutzt.
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    if (!scriptLoaded || !SITE_KEY || !turnstileRef.current || !window.turnstile || widgetId.current) {
      return;
    }
    widgetId.current = window.turnstile.render(turnstileRef.current, {
      sitekey: SITE_KEY,
      callback: (t) => setToken(t),
      "error-callback": () => setToken(""),
      "expired-callback": () => setToken(""),
    });
  }, [scriptLoaded]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const honeypot = String(formData.get("website") ?? "");

    if (!consent) {
      setErrorMessage("Bitte der Datenschutzerklärung zustimmen.");
      return;
    }
    if (SITE_KEY && !token) {
      setErrorMessage("Bitte Sicherheitsprüfung abschließen.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, honeypot, turnstileToken: token }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMessage(data.error ?? "Etwas ist schiefgelaufen.");
        setStatus("error");
        if (SITE_KEY && window.turnstile && widgetId.current) {
          window.turnstile.reset(widgetId.current);
          setToken("");
        }
        return;
      }
      setStatus("success");
    } catch {
      setErrorMessage("Netzwerkfehler. Bitte später erneut versuchen.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="text-lg text-foreground">
        Nachricht gesendet. Danke, die Antwort kommt per E-Mail.
      </div>
    );
  }

  return (
    <>
      {SITE_KEY && engaged && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          onReady={() => setScriptLoaded(true)}
        />
      )}
      <form
        method="post"
        onSubmit={handleSubmit}
        onFocus={() => setEngaged(true)}
        className="flex flex-col gap-5"
      >
        {/* Honeypot: für echte Nutzer per CSS versteckt, Bots füllen oft blind alles aus */}
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">Name</span>
          <input
            name="name"
            required
            maxLength={200}
            className="rounded-md border border-field bg-background px-3.5 py-2.5 text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">E-Mail</span>
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            className="rounded-md border border-field bg-background px-3.5 py-2.5 text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">Nachricht</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            className="rounded-md border border-field bg-background px-3.5 py-2.5 text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
          />
        </label>

        {SITE_KEY && <div ref={turnstileRef} className={engaged ? "min-h-[65px]" : ""} />}

        <label className="flex items-start gap-3 text-sm leading-relaxed text-foreground-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
          />
          <span>
            Ich habe die{" "}
            <Link href="/datenschutz" className="text-foreground underline decoration-accent underline-offset-4">
              Datenschutzerklärung
            </Link>{" "}
            gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung
            dieser Anfrage einverstanden.
          </span>
        </label>

        {errorMessage && <p role="alert" className="text-sm text-status-down">{errorMessage}</p>}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="self-start rounded-md bg-accent px-6 py-3 font-semibold text-background transition-colors hover:bg-accent-core disabled:opacity-50"
        >
          {status === "submitting" ? "Wird gesendet" : "Nachricht senden"}
        </button>
      </form>
    </>
  );
}
