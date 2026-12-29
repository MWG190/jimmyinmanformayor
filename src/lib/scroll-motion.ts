import { useEffect, useState, type RefObject } from "react";

/** True when the visitor's device asks for less motion, or the browser can't watch scrolling. */
function motionOff() {
  return (
    typeof window === "undefined" ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Sections of the page fade and slide up a little as they scroll into view.
 * Only sections still below the screen when the page loads are animated, so
 * nothing already in view blinks. Without JavaScript, or with reduced motion
 * turned on, every section simply shows. Styles: `.reveal` in styles.css.
 */
export function useSectionReveal(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || motionOff()) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>(":scope > section"));
    const below = sections.filter((section) => section.getBoundingClientRect().top > window.innerHeight);
    if (!below.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const section of below) {
      section.classList.add("reveal");
      observer.observe(section);
    }
    return () => {
      observer.disconnect();
      for (const section of below) section.classList.remove("reveal", "reveal-in");
    };
  }, [rootRef]);
}

/**
 * Counts a number up from 0 the first time its element scrolls into view.
 * Returns the number to show. The real value is what the server renders, so
 * search engines, link previews and screen readers always get it.
 */
export function useCountUp(ref: RefObject<HTMLElement | null>, target: number, durationMs = 1100) {
  const [shown, setShown] = useState(target);
  useEffect(() => {
    const element = ref.current;
    if (!element || motionOff()) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(target * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setShown(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, target, durationMs]);
  return shown;
}
