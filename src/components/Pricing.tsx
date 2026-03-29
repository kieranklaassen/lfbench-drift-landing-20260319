import { Section } from "./Section";

type Tier = {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Free",
    price: "$0",
    cadence: "per month",
    blurb: "For notebooks, fragments, and trying the voice model on shorter pieces.",
    features: [
      "One active manuscript room",
      "Idea capture & light development",
      "Community support",
    ],
    cta: "Start on Free",
  },
  {
    name: "Pro",
    price: "$28",
    cadence: "per month",
    blurb: "For working writers shipping chapters, essays, and campaigns on deadline.",
    features: [
      "Unlimited rooms & version threads",
      "Voice profiles & tone locking",
      "Long-form context windows",
      "Priority email support",
    ],
    cta: "Choose Pro",
    highlighted: true,
  },
  {
    name: "Studio",
    price: "$96",
    cadence: "per seat / month",
    blurb: "For small publishers, agencies, and newsrooms coordinating multiple voices.",
    features: [
      "Shared libraries & style governance",
      "SSO and audit-friendly exports",
      "Dedicated onboarding",
      "SLA-backed support",
    ],
    cta: "Talk to us",
  },
];

export function Pricing(): JSX.Element {
  return (
    <Section
      id="pricing"
      className="px-5 py-22 md:px-8"
      labelledBy="pricing-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <h2
            id="pricing-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-drift-ink md:text-4xl"
          >
            Invest in the work, not the churn
          </h2>
          <p className="mt-4 text-lg text-drift-muted">
            Simple tiers. No surprise limits on the parts that matter once you
            leave the outline behind.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 ${
                tier.highlighted
                  ? "border-drift-accent/70 bg-drift-surface/80 shadow-[0_0_0_1px_rgba(201,162,39,0.15)] md:-translate-y-1"
                  : "border-drift-line/80 bg-drift-bg/40 hover:border-drift-line"
              }`}
            >
              {tier.highlighted ? (
                <p className="absolute -top-3 left-8 rounded-full bg-drift-accent px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-drift-bg">
                  Most chosen
                </p>
              ) : null}
              <header>
                <h3 className="font-serif text-2xl font-semibold text-drift-ink">
                  {tier.name}
                </h3>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="font-serif text-4xl font-semibold text-drift-ink">
                    {tier.price}
                  </span>
                  <span className="text-sm text-drift-muted">{tier.cadence}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-drift-muted">
                  {tier.blurb}
                </p>
              </header>
              <ul className="mt-8 flex-1 space-y-3 text-sm text-drift-muted">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-1 text-drift-accent" aria-hidden="true">
                      ✓
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-10 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:focus-ring ${
                  tier.highlighted
                    ? "bg-drift-accent text-drift-bg hover:bg-drift-accentsoft"
                    : "border border-drift-line text-drift-ink hover:border-drift-accent/50 hover:text-drift-accent"
                }`}
              >
                {tier.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
