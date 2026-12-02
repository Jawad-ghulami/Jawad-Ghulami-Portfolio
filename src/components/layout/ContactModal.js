"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import { ease } from "@/lib/motion";

/*
 * Contact modal: one dialog for the whole site.
 *
 * ContactProvider (wrapped around the page in layout.js) owns the open
 * state and renders the dialog. Any client component can open it:
 *
 *   const { openContact } = useContactModal();
 *   openContact(triggerElement);                       // plain
 *   openContact(triggerElement, { subject: "..." });   // pre-filled subject
 *
 * ContactTrigger (components/ui) does this for ordinary buttons and links.
 * Those links still point at "/#contact", so without JavaScript they take
 * the visitor to the Contact section, which lists the email address.
 *
 * Behaviour
 *   - Opens with a dark overlay and a short fade-and-rise (fade only with
 *     reduced motion).
 *   - Closes with the close button, Escape, or a press on the overlay.
 *   - While open, page scroll is locked and the header, main content and
 *     footer are made inert, so keyboard and screen-reader users stay in
 *     the dialog. Tab and Shift+Tab wrap inside it.
 *   - On close, scroll and inert are restored and focus returns to the
 *     element that opened it (or to the main content if that element no
 *     longer exists, for example a link inside the closed mobile menu).
 *   - A draft the visitor has typed survives an accidental close; it is
 *     cleared after a successful send.
 *   - The dialog is not rendered on the server, so there is nothing to
 *     mismatch on hydration.
 */

const ContactContext = createContext({
  openContact: () => {},
  closeContact: () => {},
});

export function useContactModal() {
  return useContext(ContactContext);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const EMPTY_DRAFT = { name: "", email: "", subject: "", message: "" };

export function ContactProvider({ children }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  const panelRef = useRef(null);
  const openerRef = useRef(null);
  const lockRef = useRef(null);
  const draftRef = useRef({ ...EMPTY_DRAFT });
  const [formKey, setFormKey] = useState(0);

  const openContact = useCallback((opener, options = {}) => {
    openerRef.current =
      opener instanceof HTMLElement ? opener : document.activeElement;

    // A pre-filled subject never overwrites what the visitor already typed
    if (options.subject && !draftRef.current.subject) {
      draftRef.current = { ...draftRef.current, subject: options.subject };
      setFormKey((value) => value + 1);
    }
    setOpen(true);
  }, []);

  const closeContact = useCallback(() => setOpen(false), []);

  const lockPage = useCallback(() => {
    if (lockRef.current) return;
    const root = document.documentElement;
    const targets = Array.from(
      document.querySelectorAll("[data-site-header], main, footer")
    ).filter((element) => !element.hasAttribute("inert"));

    targets.forEach((element) => element.setAttribute("inert", ""));
    lockRef.current = { overflow: root.style.overflow, targets };
    root.style.overflow = "hidden";
  }, []);

  // Idempotent
  const releasePage = useCallback(() => {
    const lock = lockRef.current;
    if (!lock) return;
    document.documentElement.style.overflow = lock.overflow;
    lock.targets.forEach((element) => element.removeAttribute("inert"));
    lockRef.current = null;
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    lockPage();
    panelRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const items = Array.from(panelRef.current.querySelectorAll(FOCUSABLE));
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

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      releasePage();

      // Return focus once the page is no longer inert
      const opener = openerRef.current;
      openerRef.current = null;
      const target =
        opener && document.contains(opener)
          ? opener
          : document.getElementById("main-content");
      target?.focus({ preventScroll: true });
    };
  }, [open, lockPage, releasePage]);

  const onOverlayPress = (event) => {
    // Only a press that starts on the overlay itself closes the dialog, so
    // selecting text and releasing outside the panel does not.
    if (event.target === event.currentTarget) setOpen(false);
  };

  const handleSent = useCallback(() => {
    draftRef.current = { ...EMPTY_DRAFT };
  }, []);

  const value = useMemo(
    () => ({ openContact, closeContact }),
    [openContact, closeContact]
  );

  return (
    <ContactContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {open ? (
          <motion.div
            key="contact-overlay"
            role="presentation"
            onMouseDown={onOverlayPress}
            className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto bg-ink/60 backdrop-blur-[2px] sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.12 : 0.3 }}
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-dialog-title"
              tabIndex={-1}
              className="relative my-auto w-full max-w-[40rem] overflow-hidden rounded-t-3xl border border-ink/10 bg-white sm:rounded-3xl shadow-[0_30px_80px_-30px_rgba(31,27,23,0.55)] outline-none max-sm:max-h-[94dvh] max-sm:overflow-y-auto"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.98 }}
              animate={
                reduce
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.99 }
              }
              transition={
                reduce
                  ? { duration: 0.12 }
                  : { duration: 0.5, ease: ease.outExpo }
              }
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-accent"
              />

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close contact form"
                className="absolute top-3 right-3 z-10 grid size-11 place-items-center text-ink transition-colors can-hover:text-accent"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </button>

              <div className="p-6 pt-8 sm:p-9 sm:pt-10">
                <ContactForm
                  key={formKey}
                  draftRef={draftRef}
                  onSent={handleSent}
                  onClose={closeContact}
                  titleId="contact-dialog-title"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ContactContext.Provider>
  );
}
