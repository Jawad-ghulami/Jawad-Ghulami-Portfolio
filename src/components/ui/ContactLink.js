"use client";

import Link from "next/link";
import { useContactModal } from "@/components/layout/ContactModal";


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
