"use client";

import { useEffect } from "react";

/*
 * A refresh (reload) should start at the top of the page, not at the
 * scroll position or #section the browser remembers. Browsers restore the
 * previous position on reload, and after clicking a nav link the URL holds
 * a hash like /#contact, which jumps back there on refresh.
 *
 * On a reload only, this removes the hash and scrolls to the top. Opening
 * a link that has a hash (a shared /#about link, or the navigation) and
 * the back and forward buttons are not affected.
 *
 * layout.js also runs the same logic in a tiny inline script so the page
 * does not flash at the wrong position first; this component is the
 * fallback once React has loaded. Renders nothing.
 */
export default function ScrollToTopOnReload() {
  useEffect(() => {
    try {
      const entry = performance.getEntriesByType("navigation")[0];
      if (!entry || entry.type !== "reload") return;
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch {
      // Nothing to do: the page simply stays where the browser put it
    }
  }, []);

  return null;
}
