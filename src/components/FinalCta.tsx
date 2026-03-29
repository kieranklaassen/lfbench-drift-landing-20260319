import { Section } from "./Section";

export function FinalCta(): JSX.Element {
  return (
    <Section
      id="cta"
      className="px-5 pb-24 pt-8 md:px-8"
      labelledBy="cta-heading"
    >
      <div className="mx-auto max-w-4xl rounded-3xl border border-drift-line/80 bg-gradient-to-br from-drift-surface/90 via-drift-bg to-drift-bg px-8 py-16 text-center md:px-16 md:py-20">
        <h2
          id="cta-heading"
          className="font-serif text-3xl font-semibold leading-tight text-drift-ink md:text-4xl"
        >
          Keep the doubt, lose the stall
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-drift-muted">
          Drift meets you at the edge of a blank page with questions worth
          answering — then stays beside you through the slow work of making it
          sound true.
        </p>
        <a
          href="#top"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-drift-accent px-10 py-3.5 text-sm font-semibold text-drift-bg transition-transform duration-300 hover:-translate-y-0.5 hover:bg-drift-accentsoft focus-visible:focus-ring"
        >
          Try Drift free
        </a>
        <p className="mt-6 text-xs text-drift-muted">
          No credit card for Free · Cancel Pro anytime
        </p>
      </div>
    </Section>
  );
}
