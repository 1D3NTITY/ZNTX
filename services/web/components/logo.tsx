"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Persistente Marke oben links auf jeder Seite — kleine Decode-Reveal-Animation
// beim Laden (Zeichen bauen sich sequenziell auf), danach ruhiger blinkender
// Cursor statt Dauer-Animation.
const FULL = "zntx";

export function Logo() {
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (chars >= FULL.length) return;
    const t = setTimeout(() => setChars((c) => c + 1), 90);
    return () => clearTimeout(t);
  }, [chars]);

  return (
    // Immer zur Startseite (/), nicht #top — Bug: auf /impressum und
    // /datenschutz gibt es kein #top-Anker-Ziel, #top führte dort ins Leere
    // statt zurück zur eigentlichen Seite (Feedback 2026-07-27).
    <Link
      href="/"
      aria-label="zntx, zur Startseite"
      className="flex min-w-24 items-center gap-2.5 py-2 font-mono text-lg font-semibold tracking-wide text-foreground"
    >
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-foreground"
      >
        <span className="logo-diamond h-2 w-2 bg-background" />
      </span>
      {FULL.slice(0, chars)}
      <span aria-hidden="true" className="-ml-2 animate-pulse text-accent">_</span>
    </Link>
  );
}
