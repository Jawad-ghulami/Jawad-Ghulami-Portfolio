"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import ContactTrigger from "@/components/ui/ContactTrigger";
import { useContactModal } from "@/components/layout/ContactModal";
import { site } from "@/data/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

/*
 * Fixed navigation, shown on every page.
 *
 * - Links use "/#section" hrefs (site.nav), so they work from any page:
 *   on the homepage they scroll to the section; on /projects they return
 *   to the homepage section. The wordmark goes to "/#home".
 * - The active-section marker (and aria-current) only applies on the
 *   homepage; on other pages no section is marked. The section observer
 *   re-runs when the route changes, because this component stays mounted
 *   across navigation.
 * - Shrinks from 72px to 60px and gains a solid background after 24px.
 * - Hides on scroll down (past 400px) and returns on scroll up. It never
 *   hides while the menu is open or while keyboard focus is inside it,
 *   and it does not auto-hide at all with reduced motion.
 * - Desktop (810px+): links with a rolling label and a sliding active
 *   marker, plus a compact contact button that opens the contact modal
 *   (ContactModal.js). In the mobile menu, "Contact" opens it too.
 * - Mobile: a menu button opens a full-screen modal dialog.
 *     Open:   focus moves into the dialog; the header, main and footer
 *             become inert; page scroll is locked.
 *     Focus:  Tab / Shift+Tab wrap inside the dialog.
 *     Close:  Escape or the dialog's own close button closes it and
 *             returns focus to the menu button. Activating a menu link
 *             closes it and lets focus follow the link to its target.
 *             Resizing to 810px+ also closes it.
 * - Hover effects use the can-hover variants (globals.css), so they never
 *   fire on touch devices. Focus-visible styles are never gated.
 * - Without JavaScript: the menu button (data-js-only) is hidden and
 *   layout.js renders a plain list of section links in a <noscript>
 *   block. The header gets a solid background through data-site-header.
 */

const MARKER_SPRING = { type: "spring", stiffness: 380, damping: 34 };

const rollMotion = "duration-[450ms] ease-out-expo transition-transform";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function NavLink({ item, isActive, reduce }) {
  return (
    <Link
      href={item.href}
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "group type-ui relative inline-block transition-colors duration-300",
        isActive ? "text-ink" : "text-graphite can-hover:text-ink"
      )}
    >
      {isActive ? (
        <motion.span
          layoutId="nav-marker"
          aria-hidden="true"
          transition={reduce ? { duration: 0 } : MARKER_SPRING}
          className="absolute top-1/2 -left-3.5 size-1.5 -translate-y-1/2 bg-accent"
        />
      ) : null}
      <span className="relative block overflow-hidden py-1">
        <span
          className={cn(
            "block can-hover-group:-translate-y-full group-focus-visible:-translate-y-full",
            rollMotion
          )}
        >
          {item.label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-1 block translate-y-[130%] text-ink can-hover-group:translate-y-0 group-focus-visible:translate-y-0",
            rollMotion
          )}
        >
          {item.label}
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const reduce = useReducedMotion();
  const { openContact } = useContactModal();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollY } = useScroll();

  const headerRef = useRef(null);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const lockRef = useRef(null);
  const restoreFocusRef = useRef(false);
  const wasOpenRef = useRef(false);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const [observed, setObserved] = useState(null);

  // Which section is marked: only on the homepage, and "home" until the
  // observer reports otherwise. Never marked on other pages.
  const active = isHome ? (observed ?? "home") : null;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);

    if (latest < 400) {
      setHidden(false);
      return;
    }
    if (latest - previous > 2) setHidden(true);
    else if (previous - latest > 2) setHidden(false);
  });

  // Correct the initial state when the page loads already scrolled
  useEffect(() => {
    setScrolled(window.scrollY > 24);
  }, []);

  // Active section: whichever section crosses the middle of the viewport.
  // Re-runs on route change (this component persists between pages).
  useEffect(() => {
    if (!isHome) return undefined;

    const elements = site.nav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setObserved(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [isHome]);

  /* ---------------- Modal menu: lock, release, focus ---------------- */

  // Makes everything outside the dialog inert and locks page scroll.
  const lockPage = useCallback(() => {
    if (lockRef.current) return;
    const root = document.documentElement;
    const targets = [
      headerRef.current,
      ...document.querySelectorAll("main, footer"),
    ].filter((element) => element && !element.hasAttribute("inert"));

    targets.forEach((element) => element.setAttribute("inert", ""));
    lockRef.current = { overflow: root.style.overflow, targets };
    root.style.overflow = "hidden";
  }, []);

  // Idempotent: safe to call from a click handler and from effect cleanup.
  const releasePage = useCallback(() => {
    const lock = lockRef.current;
    if (!lock) return;
    document.documentElement.style.overflow = lock.overflow;
    lock.targets.forEach((element) => element.removeAttribute("inert"));
    lockRef.current = null;
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    restoreFocusRef.current = restoreFocus;
    setOpen(false);
  }, []);

  // A menu link was activated: release the page BEFORE the navigation, so
  // the target is not inside inert content, and let focus follow the link
  // instead of returning to the menu button.
  const handleMenuLink = useCallback(() => {
    releasePage();
    closeMenu(false);
  }, [releasePage, closeMenu]);

  useEffect(() => {
    if (!open) return undefined;

    const panel = panelRef.current;
    // A reopened (revived) panel must not keep inert from its exit
    panel?.removeAttribute("inert");

    lockPage();
    panel?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const items = Array.from(
        panelRef.current.querySelectorAll(FOCUSABLE)
      );
      if (!items.length) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      const inside =
        panelRef.current.contains(current) && current !== panelRef.current;

      if (event.shiftKey) {
        if (!inside || current === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Menu is mobile-only: close it if the viewport grows to tablet+
    const query = window.matchMedia("(min-width: 810px)");
    const onChange = (event) => {
      if (event.matches) closeMenu(false);
    };

    document.addEventListener("keydown", onKeyDown);
    query.addEventListener("change", onChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      query.removeEventListener("change", onChange);
      releasePage();
      // The panel stays mounted during its exit animation; keep it out of
      // the tab order and the accessibility tree until it is removed.
      panelRef.current?.setAttribute("inert", "");
    };
  }, [open, lockPage, releasePage, closeMenu]);

  // Return focus to the menu button after closing. Declared after the
  // effect above, so its cleanup (which removes inert) runs first.
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      return;
    }
    if (!wasOpenRef.current) return;

    wasOpenRef.current = false;
    if (restoreFocusRef.current) buttonRef.current?.focus();
    restoreFocusRef.current = false;
  }, [open]);

  const isHidden = !reduce && hidden && !open && !focused;
  const desktopLinks = site.nav.filter((item) => item.id !== "contact");
  const barHeight = scrolled ? "h-[60px]" : "h-[72px]";

  return (
    <>
      <motion.header
        ref={headerRef}
        data-site-header=""
        initial={false}
        animate={{ y: isHidden ? "-100%" : "0%" }}
        transition={
          reduce ? { duration: 0 } : { duration: 0.4, ease: ease.inOut }
        }
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false);
          }
        }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,border-color] duration-[350ms] ease-out-expo",
          barHeight,
          scrolled ? "border-rule bg-paper" : "border-rule/60 bg-transparent"
        )}
      >
        <div className="container-page flex h-full items-center justify-between gap-6">
          <Link
            href="/#home"
            className="font-display text-[1.25rem] leading-none font-normal tracking-[-0.01em] text-ink"
          >
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 xl:gap-10">
              {desktopLinks.map((item) => (
                <li key={item.id}>
                  <NavLink
                    item={item}
                    isActive={active === item.id}
                    reduce={reduce}
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden md:block">
            <ContactTrigger size="sm">Contact me</ContactTrigger>
          </div>

          <button
            ref={buttonRef}
            type="button"
            data-js-only=""
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="relative -mr-2.5 flex size-11 items-center justify-center md:hidden"
          >
            <span
              aria-hidden="true"
              className="absolute h-px w-6 -translate-y-[3px] bg-ink"
            />
            <span
              aria-hidden="true"
              className="absolute h-px w-6 translate-y-[3px] bg-ink"
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-paper outline-none md:hidden"
            initial={
              reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }
            }
            animate={
              reduce
                ? { opacity: 1, transition: { duration: 0.2 } }
                : {
                    clipPath: "inset(0 0 0% 0)",
                    transition: { duration: 0.7, ease: ease.wipe },
                  }
            }
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.2 } }
                : {
                    clipPath: "inset(0 0 100% 0)",
                    transition: { duration: 0.45, ease: ease.wipe },
                  }
            }
          >
            {/* The dialog carries its own wordmark and close button, so no
                control outside the modal is needed to dismiss it. */}
            <div
              className={cn(
                "container-page flex shrink-0 items-center justify-between border-b border-rule/60",
                barHeight
              )}
            >
              <Link
                href="/#home"
                onClick={handleMenuLink}
                className="font-display text-[1.25rem] leading-none font-normal tracking-[-0.01em] text-ink"
              >
                {site.name}
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => closeMenu(true)}
                className="relative -mr-2.5 flex size-11 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute h-px w-6 rotate-45 bg-ink"
                />
                <span
                  aria-hidden="true"
                  className="absolute h-px w-6 -rotate-45 bg-ink"
                />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="container-page flex flex-1 flex-col pb-8"
            >
              <ul className="flex flex-1 flex-col justify-center gap-1 py-8">
                {site.nav.map((item, index) => (
                  <li key={item.id} className="overflow-hidden pb-[0.1em]">
                    <motion.div
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              duration: 0.7,
                              ease: ease.outExpo,
                              delay: 0.25 + index * 0.06,
                            }
                      }
                    >
                      <Link
                        href={item.href}
                        onClick={(event) => {
                          if (item.id === "contact") {
                            // Contact opens the modal. The menu closes first
                            // (releasing its own lock); focus then returns
                            // to the menu button when the modal closes.
                            event.preventDefault();
                            handleMenuLink();
                            openContact(buttonRef.current);
                            return;
                          }
                          handleMenuLink();
                        }}
                        aria-current={
                          active === item.id ? "location" : undefined
                        }
                        className="type-display-l flex items-baseline gap-4 py-1 text-ink"
                      >
                        <span
                          aria-hidden="true"
                          className="type-note text-accent"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  reduce ? { duration: 0 } : { duration: 0.35, delay: 0.6 }
                }
                className="flex flex-col gap-4 border-t border-rule pt-6"
              >
                <a
                  href={`mailto:${site.email}`}
                  className="type-body-l text-ink underline decoration-ink/30 underline-offset-4 transition-colors can-hover:decoration-ink"
                >
                  {site.email}
                </a>
                <div className="type-ui flex gap-6 text-graphite">
                  {site.links.github ? (
                    <a
                      href={site.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors can-hover:text-ink"
                    >
                      GitHub
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                  {site.links.linkedin ? (
                    <a
                      href={site.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors can-hover:text-ink"
                    >
                      LinkedIn
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
