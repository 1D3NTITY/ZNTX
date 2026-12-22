import { CROSS_CUTTING_SKILLS } from "@/lib/content";

export function ProfileSection() {
  return (
    <section id="profil" aria-labelledby="profil-titel" className="scroll-mt-24">
      <h2 id="profil-titel" className="section-title">
        Technisches Profil
      </h2>
      <dl className="mt-8 divide-y divide-border border-y border-border">
        {CROSS_CUTTING_SKILLS.map((group) => (
          <div key={group.category} className="grid grid-cols-1 gap-3 py-6 md:grid-cols-[18rem_1fr] md:gap-10">
            <dt className="text-lg font-semibold text-foreground">{group.category}</dt>
            <dd>
              <ul className="grid gap-x-10 gap-y-2 text-foreground-muted sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-3xl leading-relaxed text-foreground-muted">
        Code und Texte dieser Website hat größtenteils Claude, der KI-Agent von Anthropic,
        geschrieben. Konzept, Vorgaben und Betrieb sind eigene Arbeit. Die gezeigten Systeme und
        Messwerte sind echt.
      </p>
    </section>
  );
}
