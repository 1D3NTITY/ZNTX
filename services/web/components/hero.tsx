import Link from "next/link";
import { HERO } from "@/lib/content";
import { GlitchText } from "@/components/glitch-text";

export function Hero({
  running,
  total,
  fetchedAtLabel,
}: {
  running: number;
  total: number;
  fetchedAtLabel: string | null;
}) {
  return (
    <header className="pt-28 pb-16 sm:pt-40 sm:pb-24">
      <h1 className="font-display text-[clamp(2.25rem,7.2vw,5.5rem)] font-bold leading-[1.02] tracking-tight text-balance">
        <span className="block text-foreground">{HERO.headlineLead}</span>
        <GlitchText text={HERO.headlineEmphasis} />
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted sm:text-xl">
        {HERO.intro}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href="/#projekte"
          className="rounded-md bg-accent px-6 py-3 font-semibold text-background transition-colors hover:bg-accent-core"
        >
          Projekte ansehen
        </Link>
        <Link
          href="/#kontakt"
          className="rounded-md border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-accent"
        >
          Kontakt
        </Link>
        {total > 0 && (
          <Link
            href="/#betrieb"
            className="flex items-center gap-2.5 text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: running === total ? "var(--status-online)" : "var(--status-paper)",
              }}
            />
            <span>
              {running} von {total} überwachten Diensten laufen
              {fetchedAtLabel && <>, Stand {fetchedAtLabel}</>}
            </span>
          </Link>
        )}
      </div>
    </header>
  );
}
