import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS } from "@/lib/content";
import { formatRelativeTime } from "@/lib/labels";
import { getProjectStatuses } from "@/lib/status";
import { getUptimeHistorySummary, getKumaSummary } from "@/lib/uptime-history";
import { HealthBarRow } from "@/components/health-bar";
import { LiveBadge } from "@/components/live-badge";

// Ausführliche Live-/Uptime-Übersicht (2026-09-19, Luis-Anfrage) — zeigt dieselben Daten, die
// schon auf der Startseite (Rack-Slots) und den Projekt-Detailseiten kompakt sichtbar sind, nur
// vollständiger: alle gemonitorten Projekte an einem Ort, Prozentzahlen sichtbar statt nur im
// Tooltip. Bewusst KEINE neue Datenquelle und kein neuer Live-Fetch — dieselben drei Funktionen
// wie überall sonst (lib/status.ts, lib/uptime-history.ts), damit die von SERVERMANAGEMENT
// empfohlene Architektur (keine neue Laufzeit-Abhängigkeit auf Server 1/Kuma) unangetastet bleibt.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Live-Status — zntx",
  description: "Ausführliche Live- und Uptime-Übersicht aller überwachten Projekte.",
  alternates: { canonical: "/status" },
};

export default async function StatusPage() {
  const [{ statuses, fetchedAt }, uptimeHistory, kumaSummary] = await Promise.all([
    getProjectStatuses(),
    getUptimeHistorySummary(),
    getKumaSummary(),
  ]);

  // Keine hardcodierte Projektliste — jedes Projekt mit mindestens einer der beiden Historien
  // taucht auf, alles andere (wcp-arma, n8n-automation: kein
  // Monitoring) bleibt ehrlich weg statt einer erfundenen Zeile.
  const monitored = PROJECTS.filter(
    (p) => uptimeHistory[p.id] || kumaSummary[p.id]
  );

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      <Link
        href="/"
        className="text-foreground-muted hover:text-foreground"
      >
        ← Startseite
      </Link>

      <header className="mt-6 mb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Live-Status
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-muted">
          Zwei getrennte Messungen je System. Die Selbstauskunft sagt, ob ein Dienst nach eigener
          Prüfung richtig arbeitet. Die Erreichbarkeit misst ein zweites System von außen.
        </p>
        {fetchedAt && (
          <p className="mt-2 text-sm text-foreground-muted">
            Live-Daten abgerufen um{" "}
            {new Date(fetchedAt).toLocaleTimeString("de-DE", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              timeZone: "Europe/Berlin",
            })}
          </p>
        )}
      </header>

      <div className="flex flex-col gap-6">
        {monitored.map((project) => {
          const live = statuses[project.id] ?? null;
          const uptime = uptimeHistory[project.id] ?? null;
          const kuma = kumaSummary[project.id] ?? null;

          return (
            <div key={project.id} className="rounded-xl border border-border bg-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/projekte/${project.id}`}
                  className="text-lg font-semibold text-foreground hover:text-accent-core"
                >
                  {project.name}
                </Link>
                <LiveBadge live={live} fallback="Gerade nicht abrufbar" />
              </div>

              <div className="mt-3 flex flex-col gap-1.5">
                {uptime && (
                  <HealthBarRow
                    label="Selbstauskunft"
                    segments={uptime.segments}
                    percent={uptime.percent}
                    days={uptime.days}
                    showPercent
                  />
                )}
                {kuma && (
                  <HealthBarRow
                    label="Erreichbar"
                    segments={kuma.segments}
                    percent={kuma.uptimePercent}
                    days={kuma.days}
                    tooltipSuffix={
                      kuma.lastCheckedAt
                        ? `zuletzt geprüft ${formatRelativeTime(kuma.lastCheckedAt)}`
                        : undefined
                    }
                    showPercent
                  />
                )}
                {kuma?.lastCheckedAt && (
                  <p className="mt-1 text-sm text-foreground-muted">
                    Erreichbarkeit zuletzt geprüft {formatRelativeTime(kuma.lastCheckedAt)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
