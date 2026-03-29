const nav: { href: string; label: string }[] = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Capabilities" },
  { href: "#voices", label: "Writers" },
  { href: "#pricing", label: "Pricing" },
];

export function Header(): JSX.Element {
  return (
    <header className="sticky top-0 z-50 border-b border-drift-line/80 bg-drift-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-drift-ink transition-colors duration-300 hover:text-drift-accent focus-visible:focus-ring rounded-sm"
          >
            Drift
          </a>
          <a
            href="#cta"
            className="shrink-0 rounded-full border border-drift-line bg-drift-surface px-4 py-2 text-sm font-semibold text-drift-ink transition-all duration-300 hover:border-drift-accent/50 hover:text-drift-accent focus-visible:focus-ring md:hidden"
          >
            Try Drift free
          </a>
        </div>
        <nav aria-label="Primary" className="-mx-1 overflow-x-auto md:mx-0 md:overflow-visible">
          <ul className="flex min-w-0 items-center gap-5 px-1 text-sm font-medium text-drift-muted md:gap-8">
            {nav.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="transition-colors duration-300 hover:text-drift-ink focus-visible:focus-ring rounded-sm whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#cta"
          className="hidden rounded-full border border-drift-line bg-drift-surface px-4 py-2 text-sm font-semibold text-drift-ink transition-all duration-300 hover:border-drift-accent/50 hover:text-drift-accent focus-visible:focus-ring md:inline-flex md:shrink-0"
        >
          Try Drift free
        </a>
      </div>
    </header>
  );
}
