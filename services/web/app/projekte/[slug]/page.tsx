import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/content";
import { SERVER_LABEL, STATUS_LABEL, formatLiveStatus } from "@/lib/labels";
import { getProjectStatuses } from "@/lib/status";
import { getKumaSummary } from "@/lib/uptime-history";
import { HealthBarRow } from "@/components/health-bar";
import { LiveBadge } from "@/components/live-badge";

// Ohne Regenerierung würde der Live-Status zum Build-Zeitpunkt einfrieren.
export const revalidate = 60;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return {};

  const title = `${project.name} — zntx`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projekte/${project.id}` },
    openGraph: {
      title,
      description: project.summary,
      url: `https://zntx.de/projekte/${project.id}`,
      type: "article",
    },
  };
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-foreground-muted">{label}</dt>
      <dd className="mt-1 text-foreground">{children}</dd>
    </div>
  );
}

function TextBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">{title}</h2>
      <div className="mt-3 max-w-prose text-lg leading-relaxed text-foreground-muted">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.id === slug);
  if (index === -1) notFound();
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const [{ statuses }, kumaSummary] = await Promise.all([getProjectStatuses(), getKumaSummary()]);
  const live = statuses[project.id] ?? null;
  const kuma = kumaSummary[project.id] ?? null;
  const detail = formatLiveStatus(live)?.detail;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      <Link href="/#projekte" className="text-foreground-muted hover:text-foreground">
        ← Alle Projekte
      </Link>

      <header className="mt-6">
        <h1 className="font-display text-4xl font-bold tracking-tight text-balance text-foreground sm:text-6xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground-muted sm:text-xl">
          {project.summary}
        </p>
      </header>

      <dl
        className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t-2 pt-6 lg:grid-cols-4"
        style={{ borderColor: project.accentColor }}
      >
        <Fact label="Status">{STATUS_LABEL[project.status]}</Fact>
        <Fact label={project.status === "archived" ? "Zeitraum" : "Seit"}>{project.since ?? "Unbekannt"}</Fact>
        <Fact label="Läuft auf">{project.server ? SERVER_LABEL[project.server] : "Abgeschaltet"}</Fact>
        <Fact label="Live">
          {project.status === "archived" ? (
            "Keine Messung"
          ) : (
            <>
              <LiveBadge live={live} fallback="Kein öffentlicher Status" />
              {detail && <span className="block text-sm text-foreground-muted">{detail}</span>}
            </>
          )}
        </Fact>
      </dl>

      {project.screenshot && (
        <figure className="mt-10">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-border">
            <Image
              src={project.screenshot}
              alt={`Oberfläche von ${project.name}`}
              fill
              preload
              className="object-cover object-top"
              sizes="(min-width: 1152px) 1088px, 100vw"
            />
          </div>
          {project.screenshotCaption && (
            <figcaption className="mt-3 max-w-prose text-sm text-foreground-muted">
              {project.screenshotCaption}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16">
        <div className="flex flex-col gap-12">
          <TextBlock title="Was gebaut wurde">
            <ul className="flex flex-col gap-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </TextBlock>
          <TextBlock title="Die schwierigste Stelle">{project.challenge}</TextBlock>
          <TextBlock title="Stand heute">{project.outcome}</TextBlock>
        </div>

        <aside className="flex flex-col gap-8">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-accent px-5 py-3 text-center font-semibold text-background transition-colors hover:bg-accent-core"
            >
              {project.url.replace("https://", "")} öffnen
            </a>
          )}
          <div>
            <h2 className="font-semibold text-foreground">Technik</h2>
            <ul className="mt-2 flex flex-col gap-1.5 text-foreground-muted">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          {kuma && (
            <div>
              <h2 className="mb-2 font-semibold text-foreground">Erreichbarkeit</h2>
              <HealthBarRow
                segments={kuma.segments}
                percent={kuma.uptimePercent}
                days={kuma.days}
                showPercent
              />
            </div>
          )}
          <div>
            <h2 className="font-semibold text-foreground">Eigenleistung</h2>
            <p className="mt-2 leading-relaxed text-foreground-muted">{project.myWork}</p>
          </div>
        </aside>
      </div>

      <nav
        aria-label="Weitere Projekte"
        className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8"
      >
        <Link href={`/projekte/${next.id}`} className="group">
          <span className="block text-sm text-foreground-muted">Nächstes Projekt</span>
          <span className="font-display text-2xl font-bold text-foreground group-hover:text-accent-core">
            {next.name} →
          </span>
        </Link>
        <Link
          href="/#kontakt"
          className="rounded-md border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-accent"
        >
          Kontakt
        </Link>
      </nav>
    </main>
  );
}
