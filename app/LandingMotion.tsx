"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./landing.module.css";

export function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = container.querySelectorAll("[data-landing-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.removeAttribute("data-reveal-pending");
          target.setAttribute("data-entered", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -24px 0px" },
    );

    for (const item of items) {
      // Avoid animating content already visible on hydration or scroll restoration.
      if (item.getBoundingClientRect().top < window.innerHeight) continue;
      item.setAttribute("data-reveal-pending", "");
      observer.observe(item);
    }

    return () => {
      observer.disconnect();
      for (const item of items) item.removeAttribute("data-reveal-pending");
    };
  }, []);

  return (
    <div ref={root} className={styles.motion}>
      {children}
    </div>
  );
}
