"use client";

import Link from "next/link";
import { useContactModal } from "@/components/layout/ContactModal";

/*
 * A plain text link that opens the contact modal (see ContactTrigger for
 * the button version). href="/#contact" keeps it working without
 * JavaScript and for modified clicks. `subject` pre-fills the subject
 * field unless the visitor has already typed one.
 */
export default function ContactLink({ children, subject, className, ...rest }) {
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
    <Link href="/#contact" onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
