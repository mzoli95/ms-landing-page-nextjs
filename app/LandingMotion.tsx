"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (intersectionRatio < 0.1) continue;
          target.setAttribute("data-entered", "");
          observer.unobserve(target);
        }
      },
      { threshold: 0.1 },
    );

    root.current
      .querySelectorAll("[data-landing-reveal]")
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} data-landing-motion>
      {children}
    </div>
  );
}
