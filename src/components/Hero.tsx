export function Hero(): JSX.Element {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-drift-line/60"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden="true"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-drift-ink"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-8 md:py-28">
        <div className="space-y-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-drift-accentsoft">
            Creative writing, re-centered
          </p>
          <h1
            id="hero-heading"
            className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-drift-ink md:text-5xl lg:text-6xl"
          >
            Where ideas find their{" "}
            <span className="italic text-drift-accent">flow</span>.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-drift-muted md:text-xl">
            Drift is an AI partner for novelists, essayists, and editors — built
            to develop threads of thought, unblock voice, and honor the
            long-form craft behind serious work.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-drift-accent px-7 py-3 text-sm font-semibold text-drift-bg transition-transform duration-300 hover:-translate-y-0.5 hover:bg-drift-accentsoft focus-visible:focus-ring"
            >
              Start writing
            </a>
            <a
              href="#how"
              className="text-sm font-medium text-drift-muted underline-offset-4 transition-colors duration-300 hover:text-drift-ink hover:underline focus-visible:focus-ring rounded-sm"
            >
              See how it works
            </a>
          </div>
        </div>

        <div
          className="relative flex min-h-[280px] items-center justify-center md:min-h-[360px]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 320"
            className="h-auto w-full max-w-md text-drift-line"
            role="img"
            aria-label="Abstract flowing lines suggesting a river of words"
          >
            <title>Abstract flowing lines suggesting a river of words</title>
            <path
              d="M20 160 Q100 80 180 140 T340 120"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              className="animate-driftline text-drift-accent/40"
              strokeDasharray="6 10"
            />
            <path
              d="M40 200 Q120 120 200 180 T360 160"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-drift-ink/35"
            />
            <path
              d="M60 240 Q140 180 220 220 T380 200"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              className="text-drift-muted/50"
            />
            <g className="font-serif text-[42px] fill-drift-ink/20">
              <text x="48" y="100" transform="rotate(-8 48 100)">
                draft
              </text>
              <text x="200" y="260" transform="rotate(6 200 260)">
                voice
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
