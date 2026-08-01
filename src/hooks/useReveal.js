import { useEffect } from "react";

const REVEALED = "is-in";

/**
 * Adds `.is-in` to every [data-reveal] element as it scrolls into view.
 * One observer for the whole page — cheaper than a hook per component.
 *
 * IntersectionObserver delivers no callbacks while the document is hidden
 * (background tab, prerender, restored session), which would leave
 * above-the-fold content clipped forever. So anything already at or above the
 * fold is swept in directly, and the sweep is retried on a timer and whenever
 * the document becomes visible. rAF alone can't cover this — it is frozen in
 * hidden documents too.
 */
export default function useReveal() {
  useEffect(() => {
    const pending = () =>
      Array.from(document.querySelectorAll(`[data-reveal]:not(.${REVEALED})`));

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced || !("IntersectionObserver" in window)) {
      pending().forEach((node) => node.classList.add(REVEALED));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(REVEALED);
          observer.unobserve(entry.target);
        });
      },
      // threshold 0: a zero-height or taller-than-viewport target can never
      // reach a fractional ratio, and would never reveal.
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    pending().forEach((node) => observer.observe(node));

    const sweep = () => {
      const line = window.innerHeight * 0.92;
      pending().forEach((node) => {
        if (node.getBoundingClientRect().top < line) {
          node.classList.add(REVEALED);
          observer.unobserve(node);
        }
      });
    };

    // Two frames so the pre-reveal state paints before the class lands and the
    // transition actually runs.
    let inner = 0;
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(sweep);
    });
    // Timer backstop: fires even when the document is hidden.
    const timer = window.setTimeout(sweep, 400);

    const onVisibility = () => {
      if (!document.hidden) sweep();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(outer);
      window.cancelAnimationFrame(inner);
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
}
