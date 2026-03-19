import { useEffect, useRef, useState, type RefObject } from "react";

export function useReveal(): {
  ref: RefObject<HTMLDivElement>;
  visible: boolean;
} {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [visible]);

  return { ref, visible };
}
