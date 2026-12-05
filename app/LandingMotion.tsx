"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./landing.module.css";

export function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(
      container.querySelectorAll("[data-landing-reveal]"),
    );
    const viewportHeight = window.innerHeight;
    // Read layout before writing the pending state to avoid repeated layout work.
    const pending = items.filter(
      (item) => item.getBoundingClientRect().top >= viewportHeight,
    );
    const compact = window.matchMedia("(max-width: 767px)").matches;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.removeAttribute("data-reveal-pending");
          target.setAttribute("data-entered", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: compact ? "0px 0px 28px 0px" : "0px 0px -8px 0px" },
    );

    for (const item of pending) {
      item.setAttribute("data-reveal-pending", "");
      observer.observe(item);
    }

    return () => {
      observer.disconnect();
      for (const item of pending) item.removeAttribute("data-reveal-pending");
    };
  }, []);

  return (
    <div ref={root} className={styles.motion}>
      {children}
    </div>
  );
}
