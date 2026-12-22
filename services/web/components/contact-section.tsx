import { LINKS } from "@/lib/content";
import { ContactForm } from "@/components/contact-form";

export function ContactSection() {
  return (
    <section
      id="kontakt"
      aria-labelledby="kontakt-titel"
      className="grid scroll-mt-24 grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16"
    >
      <div>
        <h2 id="kontakt-titel" className="section-title">
          Kontakt
        </h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-foreground-muted">
          Frage zu einem Projekt oder eine Idee? Schreib über das Formular oder direkt per E-Mail.
        </p>
        <a
          href={`mailto:${LINKS.contactEmail}`}
          className="mt-4 inline-block text-lg text-foreground underline decoration-accent underline-offset-4 hover:text-accent-core"
        >
          {LINKS.contactEmail}
        </a>
      </div>
      <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
        <ContactForm />
      </div>
    </section>
  );
}
