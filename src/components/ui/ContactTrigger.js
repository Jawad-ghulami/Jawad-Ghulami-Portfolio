"use client";

import Button from "@/components/ui/Button";
import { useContactModal } from "@/components/layout/ContactModal";

/*
 * A Button that opens the contact modal.
 *
 * It keeps href="/#contact", so a middle click, a modified click, or a
 * visitor without JavaScript still goes to the Contact section of the
 * homepage. A plain click opens the modal instead.
 *
 *   subject   optional text to pre-fill the subject field (ignored if the
 *             visitor has already typed a subject)
 *
 * All other props (variant, size, icon, className) go to Button.
 */
export default function ContactTrigger({ children, subject, ...props }) {
  const { openContact } = useContactModal();

  const handleClick = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    openContact(event.currentTarget, subject ? { subject } : undefined);
  };

  return (
    <Button href="/#contact" onClick={handleClick} {...props}>
      {children}
    </Button>
  );
}
