"use client";

import Button from "@/components/ui/Button";
import { useContactModal } from "@/components/layout/ContactModal";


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
