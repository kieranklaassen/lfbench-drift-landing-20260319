import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
};

export function Section({
  id,
  children,
  className = "",
  labelledBy,
}: SectionProps): JSX.Element {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`scroll-mt-24 transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      }`.trim()}
    >
      <section
        id={id}
        aria-labelledby={labelledBy}
        className={className.trim() || undefined}
      >
        {children}
      </section>
    </div>
  );
}
