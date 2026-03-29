import { Section } from "./Section";

type Quote = {
  name: string;
  role: string;
  quote: string;
};

const quotes: Quote[] = [
  {
    name: "Amara Okonkwo",
    role: "Novelist · The Weight of Rivers",
    quote:
      "Drift doesn’t finish sentences for me. It finishes arguments — the ones I didn’t know I was avoiding until chapter nine.",
  },
  {
    name: "Julian Voss",
    role: "Essay editor · Northline Review",
    quote:
      "We dropped three ‘AI polish’ tools. Drift is the only one that leaves our contributors sounding more like themselves.",
  },
  {
    name: "Mira Castellanos",
    role: "Brand voice lead · Field & Ledger",
    quote:
      "Campaign drafts used to flatten our tone. Now the long copy room has a sparring partner that remembers our commas and our contradictions.",
  },
];

export function SocialProof(): JSX.Element {
  return (
    <Section
      id="voices"
      className="border-b border-drift-line/60 bg-drift-surface/30 px-5 py-22 md:px-8"
      labelledBy="voices-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="voices-heading"
          className="font-serif text-3xl font-semibold tracking-tight text-drift-ink md:text-4xl"
        >
          Trusted in quiet rooms
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-drift-muted">
          Fiction desks, literary magazines, and small studios use Drift where
          voice is the product.
        </p>
        <ul className="mt-16 grid gap-10 md:grid-cols-3">
          {quotes.map((q) => (
            <li key={q.name}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-drift-line/70 bg-drift-bg/60 p-8">
                <blockquote>
                  <p className="font-serif text-lg leading-relaxed text-drift-ink">
                    “{q.quote}”
                  </p>
                </blockquote>
                <figcaption className="mt-8 text-sm text-drift-muted">
                  <span className="font-semibold text-drift-ink">{q.name}</span>
                  <br />
                  {q.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
