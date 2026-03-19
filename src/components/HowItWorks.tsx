import { Section } from "./Section";

type Step = {
  title: string;
  body: string;
  icon: JSX.Element;
};

const steps: Step[] = [
  {
    title: "Catch the spark",
    body: "Drop fragments, images, and half-sentences into a canvas that keeps context without forcing a outline.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <circle
          cx="20"
          cy="22"
          r="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-drift-accent"
        />
        <path
          d="M28 18l12-6M30 26l10 2M26 32l8 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-drift-muted"
        />
      </svg>
    ),
  },
  {
    title: "Develop the thread",
    body: "Drift asks sharper questions than “write more” — it pressure-tests logic, metaphor, and motive until the piece knows what it wants to say.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <path
          d="M10 34c8-12 14-18 28-20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-drift-accent"
        />
        <path
          d="M14 38c6-8 12-14 22-16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          className="text-drift-muted"
        />
      </svg>
    ),
  },
  {
    title: "Refine in your voice",
    body: "Tone profiles and line-level coaching keep diction yours — polished, not homogenized. Built for chapters and essays, not disposable drafts.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
        <path
          d="M14 14h20v20H14z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-drift-muted"
        />
        <path
          d="M18 22h12M18 28h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-drift-accent"
        />
      </svg>
    ),
  },
];

export function HowItWorks(): JSX.Element {
  return (
    <Section
      id="how"
      className="border-b border-drift-line/60 bg-drift-bg px-5 py-22 md:px-8"
      labelledBy="how-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <h2
            id="how-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-drift-ink md:text-4xl"
          >
            A calm loop for deep work
          </h2>
          <p className="mt-4 text-lg text-drift-muted">
            Three movements — capture, develop, refine — tuned for writers who
            measure progress in insight, not word count.
          </p>
        </div>
        <ol className="grid gap-12 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-drift-line/80 bg-drift-surface/40 p-8 transition-colors duration-300 hover:border-drift-accent/30"
            >
              <span className="mb-6 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-drift-line bg-drift-bg">
                  {step.icon}
                </span>
                <span className="font-mono text-xs text-drift-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="font-serif text-xl font-semibold text-drift-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-drift-muted leading-relaxed">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
