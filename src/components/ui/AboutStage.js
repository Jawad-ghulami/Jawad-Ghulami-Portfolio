"use client";

import { useEffect, useRef } from "react";

/*
 * AboutStage: the only logic the About grid needs on the client.
 *
 * It renders the grid wrapper (the cards are server-rendered children) and
 * decides WHEN each card's entrance plays. All motion itself is CSS
 * (globals.css, "About bento grid"), driven by data-about-state on each
 * card:
 *
 *   (no attribute)  final, fully visible state. This is what the server
 *                   renders, so no JS / failed observer / reduced motion
 *                   all show the finished layout.
 *   "pending"       hidden starting state (below the fold only).
 *   "visible"       reveal plays (or the card was already on screen).
 *
 * No flicker, in order:
 *   1. Bail out (leave everything visible) if IntersectionObserver or
 *      matchMedia is missing, or reduced motion is on.
 *   2. Cards already near or above the viewport go straight to "visible"
 *      and never hide, so a reload mid-page or a /#about link shows no
 *      hide-then-show flash.
 *   3. The observer is created and configured FIRST. Only then are the
 *      remaining (below-the-fold, so off-screen) cards set to "pending"
 *      and observed.
 *   4. Any error removes the attribute again, so nothing stays hidden.
 *   5. Cleanup removes "pending" (React Strict Mode re-runs effects).
 *
 * Triggering:
 *   xl and up   the first card to come into view starts the whole group
 *               (the grid mostly fits on screen). The timeline card is the
 *               exception: it only starts when it is itself on screen, so
 *               its line fill never plays unseen. If it starts after the
 *               group it gets data-about-late, which removes its stagger
 *               offset.
 *   below xl    each card starts on its own as it scrolls into view.
 *
 * The attribute is set on the DOM element, not through React state, so the
 * server and client markup are identical (no hydration mismatch).
 */

const DESKTOP_QUERY = "(min-width: 1200px)";

export default function AboutStage({ children, ...rest }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    // No observer, or cannot read the motion preference: stay visible
    if (typeof window.IntersectionObserver === "undefined") return undefined;
    if (typeof window.matchMedia !== "function") return undefined;

    // Reduced motion: stay visible, no reveal, no looping motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const cards = Array.from(root.querySelectorAll("[data-about-card]"));
    if (cards.length === 0) return undefined;

    const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
    const reached = new Set();
    let groupStarted = false;
    let observer = null;

    const show = (card, late = false) => {
      if (card.dataset.aboutState !== "pending") return;
      if (late) card.dataset.aboutLate = "";
      card.dataset.aboutState = "visible";
      observer?.unobserve(card);
    };

    try {
      // 1. Create and configure the observer first
      observer = new window.IntersectionObserver(
        (entries) => {
          const startedEarlier = groupStarted;
          let startGroup = false;

          // A card counts as reached when it is on screen, or already
          // above the viewport (jumped past): never leave it hidden
          for (const entry of entries) {
            const isReached =
              entry.isIntersecting || entry.boundingClientRect.bottom < 0;
            if (isReached) {
              reached.add(entry.target);
            } else {
              reached.delete(entry.target);
            }
          }

          for (const entry of entries) {
            const card = entry.target;
            if (!reached.has(card)) continue;

            if (!isDesktop()) {
              show(card);
            } else if (card.dataset.aboutCard === "timeline") {
              show(card, startedEarlier);
            } else {
              startGroup = true;
            }
          }

          if (startGroup) {
            groupStarted = true;
            for (const card of cards) {
              if (card.dataset.aboutCard === "timeline") {
                if (reached.has(card)) show(card);
              } else {
                show(card);
              }
            }
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0 }
      );

      // 2. Cards already on screen (or scrolled past) never hide
      const pending = [];
      for (const card of cards) {
        if (card.dataset.aboutState) continue; // already handled
        if (card.getBoundingClientRect().top < window.innerHeight * 0.85) {
          card.dataset.aboutState = "visible";
        } else {
          pending.push(card);
        }
      }

      // 3. Only now hide the below-the-fold cards and start observing
      for (const card of pending) {
        card.dataset.aboutState = "pending";
        observer.observe(card);
      }
    } catch {
      // Setup failed: never leave content hidden
      observer?.disconnect();
      for (const card of cards) {
        delete card.dataset.aboutState;
        delete card.dataset.aboutLate;
      }
      return undefined;
    }

    return () => {
      observer.disconnect();
      // A torn-down observer can no longer reveal the card, so do not
      // leave it pending (Strict Mode re-runs the effect)
      for (const card of cards) {
        if (card.dataset.aboutState === "pending") {
          delete card.dataset.aboutState;
        }
      }
    };
  }, []);

  return (
    <div ref={rootRef} {...rest}>
      {children}
    </div>
  );
}
