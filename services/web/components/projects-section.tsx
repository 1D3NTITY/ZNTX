import Image from "next/image";
import Link from "next/link";
import { PROJECTS, type ProjectNode } from "@/lib/content";
import { STATUS_LABEL } from "@/lib/labels";
import type { LiveStatus } from "@/lib/status";
import { LiveBadge } from "@/components/live-badge";

type Statuses = Record<string, LiveStatus | null>;

const ACTIVE = PROJECTS.filter((p) => p.status !== "archived");
const WITH_PREVIEW = ACTIVE.filter((p) => p.screenshot);
const WITHOUT_PREVIEW = ACTIVE.filter((p) => !p.screenshot);
const ARCHIVED = PROJECTS.filter((p) => p.status === "archived");

function accent(project: ProjectNode) {
  return { ["--card-accent" as string]: project.accentColor };
}

function StatusLine({ project, live }: { project: ProjectNode; live: LiveStatus | null }) {
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <LiveBadge live={live} />
      <span className="text-sm text-foreground-muted">{STATUS_LABEL[project.status]}</span>
    </span>
  );
}

function PreviewCard({
  project,
  live,
  wide,
  flip,
  preload,
}: {
  project: ProjectNode;
  live: LiveStatus | null;
  wide?: boolean;
  flip?: boolean;
  preload?: boolean;
}) {
  return (
    <article
      style={accent(project)}
      className={`project-card group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface ${
        wide ? "md:col-span-2 lg:flex-row lg:items-stretch" : ""
      } ${flip ? "lg:flex-row-reverse" : ""}`}
    >
      <div className={`relative overflow-hidden ${wide ? "aspect-[3/2] lg:w-3/5 lg:shrink-0" : "aspect-[3/2]"}`}>
        <Image
          src={project.screenshot!}
          alt={`Oberfläche von ${project.name}`}
          fill
          preload={preload}
          sizes={wide ? "(min-width: 1024px) 690px, 100vw" : "(min-width: 768px) 560px, 100vw"}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <StatusLine project={project} live={live} />
        <h3
          className={`mt-3 font-display font-bold tracking-tight text-foreground ${
            wide ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
          }`}
        >
          <Link href={`/projekte/${project.id}`} className="card-link">
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 max-w-prose leading-relaxed text-foreground-muted">{project.summary}</p>
        <p className="mt-5 text-sm text-foreground-muted">{project.stack.slice(0, 4).join(", ")}</p>
      </div>
    </article>
  );
}

function CompactCard({ project, live }: { project: ProjectNode; live: LiveStatus | null }) {
  return (
    <article
      style={accent(project)}
      className="project-card relative rounded-xl border border-border bg-surface p-6 sm:p-7"
    >
      <StatusLine project={project} live={live} />
      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
        <Link href={`/projekte/${project.id}`} className="card-link">
          {project.name}
        </Link>
      </h3>
      <p className="mt-2 leading-relaxed text-foreground-muted">{project.summary}</p>
    </article>
  );
}

export function ProjectsSection({ statuses }: { statuses: Statuses }) {
  const last = WITH_PREVIEW.length - 1;

  return (
    <section id="projekte" aria-labelledby="projekte-titel" className="scroll-mt-24">
      <h2 id="projekte-titel" className="section-title">
        Projekte
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {WITH_PREVIEW.map((project, i) => (
          <PreviewCard
            key={project.id}
            project={project}
            live={statuses[project.id] ?? null}
            wide={i === 0 || i === last}
            flip={i === last}
            preload={i === 0}
          />
        ))}
        {WITHOUT_PREVIEW.map((project) => (
          <CompactCard key={project.id} project={project} live={statuses[project.id] ?? null} />
        ))}
      </div>

      <h3 className="mt-14 text-lg font-semibold text-foreground">Archiv</h3>
      <ul className="mt-3 divide-y divide-border border-y border-border">
        {ARCHIVED.map((project) => (
          <li key={project.id} className="relative py-4 sm:grid sm:grid-cols-[16rem_1fr] sm:gap-6">
            <Link
              href={`/projekte/${project.id}`}
              className="card-link font-semibold text-foreground hover:text-accent-core"
            >
              {project.name}
            </Link>
            <p className="mt-1 text-foreground-muted sm:mt-0">{project.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
