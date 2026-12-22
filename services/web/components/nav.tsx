"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";

const LINKS = [
  { id: "projekte", label: "Projekte" },
  { id: "betrieb", label: "Betrieb" },
  { id: "kontakt", label: "Kontakt" },
];

export function Nav() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el && (atBottom || el.getBoundingClientRect().top <= line)) current = id;
      }
      setActiveId(current);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Logo />
        <nav aria-label="Hauptnavigation" className="flex items-center gap-0.5 sm:gap-2">
          {LINKS.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={activeId === id ? "location" : undefined}
              className={`rounded-md px-2.5 py-2.5 text-sm font-medium transition-colors hover:text-foreground sm:px-3.5 ${
                activeId === id ? "text-foreground" : "text-foreground-muted"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
