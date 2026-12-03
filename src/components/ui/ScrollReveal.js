"use client";

import { useEffect, useRef } from "react";

export default function ScrollReveal({
  as: Tag = "div",
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    // Already revealed: nothing to do
    if (element.dataset.srState === "visible") return undefined;

    // No observer support: leave the content visible
    if (typeof window.IntersectionObserver === "undefined") return undefined;

    // Reduced motion: leave the content visible. matchMedia is checked
    // first so an environment without it leaves the content visible
    // instead of throwing.
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    // Already on screen (or scrolled past, or not rendered): leave it
    // visible, no flash
    if (element.getBoundingClientRect().top < window.innerHeight * 0.85) {
      return undefined;
    }

    let observer = null;

    try {
      // 1. Create and configure the observer first
      observer = new window.IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            element.dataset.srState = "visible";
            observer?.disconnect();
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0 }
      );

      // 2. Only then hide the content, and start observing
      element.dataset.srState = "pending";
      observer.observe(element);
    } catch {
      // Setup failed: never leave content hidden
      observer?.disconnect();
      delete element.dataset.srState;
      return undefined;
    }

    return () => {
      observer.disconnect();
      // A torn-down observer can no longer reveal the content, so do not
      // leave it pending (e.g. StrictMode re-runs the effect)
      if (element.dataset.srState === "pending") {
        delete element.dataset.srState;
      }
    };
  }, []);

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
