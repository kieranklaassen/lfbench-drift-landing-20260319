import { Section } from "./Section";

type Feature = {
  title: string;
  body: string;
  icon: JSX.Element;
};

const features: Feature[] = [
  {
    title: "Idea development, not text vending",
    body: "Drift maps tensions, blind spots, and narrative debt so you extend thought instead of outsourcing it.",
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <path
          d="M8 28l8-16 8 10 8-14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-drift-accent"
        />
      </svg>
    ),
  },
  {
    title: "Voice memory that respects craft",
    body: "Cadence, diction, and rhetorical habits stay anchored. Edits read like you on a sharper day — not a committee.",
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <path
          d="M12 26c4-8 8-12 16-12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="text-drift-accent"
        />
        <circle
          cx="14"
          cy="14"
          r="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-drift-muted"
        />
      </svg>
    ),
  },
  {
    title: "Long-form rooms with staying power",
    body: "Projects hold research, marginalia, and revision history alongside the manuscript — continuity for books, features, and serials.",
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <rect
          x="10"
          y="8"
          width="20"
          height="24"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-drift-muted"
        />
        <path
          d="M14 16h12M14 22h8M14 28h10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-drift-accent"
        />
      </svg>
    ),
  },
  {
    title: "Editorial judgment, on request",
    body: "Line queries, structure prompts, and “what if” branches arrive when you invite them — never as autopilot.",
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <path
          d="M20 8v8M20 24v8M8 20h8M24 20h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-drift-accent"
        />
        <circle
          cx="20"
          cy="20"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          className="text-drift-muted"
        />
      </svg>
    ),
  },
];

export function Features(): JSX.Element {
  return (
    <Section
      id="features"
      className="border-b border-drift-line/60 px-5 py-22 md:px-8"
      labelledBy="features-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2
              id="features-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-drift-ink md:text-4xl"
            >
              Built for writers who still believe in revision
            </h2>
          </div>
          <p className="max-w-md text-drift-muted md:text-right">
            Different from generic assistants: Drift privileges judgment,
            continuity, and the uneven beauty of a human sentence.
          </p>
        </div>
        <ul className="grid gap-10 md:grid-cols-2">
          {features.map((f) => (
            <li
              key={f.title}
              className="group flex gap-6 border-l-2 border-drift-line pl-6 transition-colors duration-300 hover:border-drift-accent/60"
            >
              <div className="shrink-0 pt-1">{f.icon}</div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-drift-ink">
                  {f.title}
                </h3>
                <p className="mt-3 text-drift-muted leading-relaxed">
                  {f.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
