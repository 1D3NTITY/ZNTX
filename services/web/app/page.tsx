import { BootIntro } from "@/components/boot-intro";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { OperationsSection } from "@/components/operations-section";
import { ProfileSection } from "@/components/profile-section";
import { ProjectsSection } from "@/components/projects-section";
import { SYSTEMS_IN_OPERATION, SYSTEMS_TOTAL } from "@/lib/content";
import { formatSnapshotTime } from "@/lib/labels";
import { countRunning } from "@/lib/live-summary";
import { getProjectStatuses } from "@/lib/status";
import { getKumaSummary } from "@/lib/uptime-history";

// Rendert pro Aufruf: lib/status.ts fragt ungecacht ab und begrenzt die Last selbst (60 s).
export default async function Home() {
  const [{ statuses, fetchedAt }, kumaSummary] = await Promise.all([
    getProjectStatuses(),
    getKumaSummary(),
  ]);
  const fetchedAtLabel = formatSnapshotTime(fetchedAt);

  return (
    <main className="flex flex-1 flex-col">
      <BootIntro systems={SYSTEMS_TOTAL} operational={SYSTEMS_IN_OPERATION} />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Hero {...countRunning(statuses)} fetchedAtLabel={fetchedAtLabel} />
        <div className="flex flex-col gap-24 pb-24 sm:gap-32 sm:pb-32">
          <ProjectsSection statuses={statuses} />
          <OperationsSection
            statuses={statuses}
            fetchedAtLabel={fetchedAtLabel}
            kumaSummary={kumaSummary}
          />
          <ProfileSection />
          <ContactSection />
        </div>
      </div>
    </main>
  );
}
