import Link from "next/link";
import { PROJECTS, SYSTEMS_IN_OPERATION, SYSTEMS_TOTAL } from "@/lib/content";
import { SERVER_LABEL } from "@/lib/labels";
import type { LiveStatus } from "@/lib/status";
import type { KumaSummary } from "@/lib/uptime-history";
import { HealthBarRow } from "@/components/health-bar";
import { LiveBadge } from "@/components/live-badge";
import { LiveTerminal } from "@/components/live-terminal";

type Server = "server-1" | "server-2";

const DESCRIPTION: Record<Server, string> = {
  "server-1": "Web-Apps, Datenbanken, Chat-Server und diese Website",
  "server-2": "Trading-Bot und Community-Dienste",
};

function ServerPanel({
  server,
  statuses,
  kumaSummary,
}: {
  server: Server;
  statuses: Record<string, LiveStatus | null>;
  kumaSummary: Record<string, KumaSummary | null>;
}) {
  const projects = PROJECTS.filter((p) => p.server === server && p.status !== "archived");

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h3 className="font-display text-xl font-bold text-foreground">{SERVER_LABEL[server]}</h3>
      <p className="mt-1 text-sm text-foreground-muted">{DESCRIPTION[server]}</p>
      <ul className="mt-4 divide-y divide-border">
        {projects.map((project) => {
          const kuma = kumaSummary[project.id];
          return (
            <li key={project.id} className="py-3.5">
              <div className="flex items-center justify-between gap-4">
                <Link
                  href={`/projekte/${project.id}`}
                  className="min-w-0 truncate font-semibold text-foreground hover:text-accent-core"
                >
                  {project.name}
                </Link>
                <LiveBadge live={statuses[project.id] ?? null} fallback="Kein öffentlicher Status" />
              </div>
              {kuma && (
                <div className="mt-2">
                  <HealthBarRow
                    label="Erreichbar"
                    segments={kuma.segments}
                    percent={kuma.uptimePercent}
                    days={kuma.days}
                    showPercent
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function OperationsSection({
  statuses,
  fetchedAtLabel,
  kumaSummary,
}: {
  statuses: Record<string, LiveStatus | null>;
  fetchedAtLabel: string | null;
  kumaSummary: Record<string, KumaSummary | null>;
}) {
  return (
    <section id="betrieb" aria-labelledby="betrieb-titel" className="scroll-mt-24">
      <h2 id="betrieb-titel" className="section-title">
        Betrieb
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground-muted">
        Jedes System meldet seinen Zustand selbst. Ein zweites System prüft unabhängig davon, ob es
        von außen erreichbar ist.{" "}
        <Link href="/status" className="text-foreground underline decoration-accent underline-offset-4 hover:text-accent-core">
          Alle Messwerte
        </Link>
      </p>
      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <ServerPanel server="server-1" statuses={statuses} kumaSummary={kumaSummary} />
        <div className="flex min-w-0 flex-col gap-6">
          <ServerPanel server="server-2" statuses={statuses} kumaSummary={kumaSummary} />
          <LiveTerminal
            statuses={statuses}
            fetchedAtLabel={fetchedAtLabel}
            operationalCount={SYSTEMS_IN_OPERATION}
            totalCount={SYSTEMS_TOTAL}
          />
        </div>
      </div>
    </section>
  );
}
