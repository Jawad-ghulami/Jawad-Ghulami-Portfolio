"use client";

import { useEffect, useId, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Check, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { site, whatsappHref } from "@/data/site";
import { cn } from "@/lib/utils";

/*
 * Contact form (used inside the contact modal).
 *
 * Fields: name, email, subject, message. All are required, validated in
 * the browser on submit (and again on blur once a field has been touched).
 * Each error is shown under its field, linked with aria-describedby, and
 * focus moves to the first invalid field.
 *
 * Sending
 *   Uses the official EmailJS browser SDK (@emailjs/browser), straight from
 *   the browser, with no API route. The template receives exactly
 *   { name, email, subject, message }, trimmed. The service ID, template ID
 *   and public key come from .env.local:
 *     NEXT_PUBLIC_EMAILJS_SERVICE_ID
 *     NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
 *     NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
 *   (the public key is designed to be public; no private key is used).
 *   Success is shown only when EmailJS resolves with status 200. If any of
 *   the three variables is missing the form NEVER reports success: it says
 *   nothing was sent and offers a pre-filled email instead.
 *
 * States: idle, sending, sent, failed (EmailJS or the network failed) and
 * unconfigured (a variable is missing). Sent replaces the form with a
 * confirmation; the failure states keep what the visitor typed so they can
 * retry.
 *
 * Props
 *   draftRef   ref whose .current is { name, email, subject, message }.
 *              The form reads its starting values from it and keeps it in
 *              sync, so a draft survives closing the modal.
 *   onSent     called once after a successful send
 *   onClose    closes the modal
 *   titleId    id for the form heading (the dialog's aria-labelledby)
 *   variant    "modal" (default) shows its own heading; "inline" is used
 *              inside the Contact section, which already has a heading,
 *              so the form shows no heading and no Close button.
 *
 * WhatsApp: "Chat on WhatsApp" is a plain link that opens a chat with the
 * number in data/site.js. It does not send or pre-fill anything.
 */

const LIMITS = { name: 100, email: 254, subject: 150, message: 2000 };
const TOPICS = [
  "Website project",
  "Landing page",
  "Job opportunity",
  "Something else",
];
const SEND_TIMEOUT_MS = 15000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(email))
    errors.email = "Enter a valid email address, like name@example.com.";

  if (!subject) errors.subject = "Add a short subject.";
  else if (subject.length < 3)
    errors.subject = "Subject must be at least 3 characters.";

  if (!message) errors.message = "Write a message.";
  else if (message.length < 10)
    errors.message = "Message must be at least 10 characters.";

  return errors;
}

function Field({
  label,
  name,
  error,
  hint,
  multiline = false,
  value,
  onChange,
  onBlur,
  type = "text",
  autoComplete,
  inputRef,
  fieldId,
  placeholder,
}) {
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") ||
    undefined;

  const control = cn(
    "type-body w-full rounded-xl border bg-stone/60 px-4 text-ink transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-mute",
    "focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(29,107,102,0.14)]",
    error
      ? "border-accent bg-white"
      : "border-ink/10 can-hover:border-ink/30 can-hover:bg-white",
    multiline ? "min-h-40 resize-y py-3.5" : "h-[52px]"
  );

  const shared = {
    id: fieldId,
    name,
    value,
    onChange,
    onBlur,
    ref: inputRef,
    required: true,
    "aria-required": "true",
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
    maxLength: LIMITS[name],
    placeholder,
    className: control,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={fieldId} className="type-ui font-medium text-ink">
        {label}
        <span className="sr-only"> (required)</span>
        <span aria-hidden="true" className="ml-1 text-accent">
          *
        </span>
      </label>

      {multiline ? (
        <textarea rows={5} {...shared} />
      ) : (
        <input type={type} autoComplete={autoComplete} {...shared} />
      )}

      {hint ? (
        <p id={hintId} className="type-note text-right text-mute">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="type-ui text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm({
  draftRef,
  onSent,
  onClose,
  titleId = "contact-form-title",
  variant = "modal",
}) {
  const inline = variant === "inline";
  const uid = useId();
  const [values, setValues] = useState(
    () => draftRef?.current ?? { name: "", email: "", subject: "", message: "" }
  );
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed | unconfigured
  const [sentTo, setSentTo] = useState({ name: "", email: "" });

  const refs = {
    name: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null),
  };
  const doneRef = useRef(null);
  const mountedRef = useRef(true);

  // Remember whether the form is still on screen, so a late EmailJS reply
  // never updates a form that has gone away
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Move focus to the confirmation so screen reader users hear it
  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  const fieldId = (name) => `${uid}-${name}`;

  const update = (name) => (event) => {
    const next = { ...values, [name]: event.target.value };
    setValues(next);
    if (draftRef) draftRef.current = next;
    // Re-check a field that already shows an error, so it clears as soon
    // as it is fixed
    if (errors[name]) {
      const fresh = validate(next);
      setErrors((current) => ({ ...current, [name]: fresh[name] }));
    }
  };

  const blur = (name) => () => {
    setTouched((current) => ({ ...current, [name]: true }));
    const fresh = validate(values);
    setErrors((current) => ({ ...current, [name]: fresh[name] }));
  };

  // A topic chip fills the subject; the visitor can still edit it
  const pickTopic = (topic) => {
    const next = { ...values, subject: topic };
    setValues(next);
    if (draftRef) draftRef.current = next;
    if (errors.subject) setErrors((current) => ({ ...current, subject: undefined }));
  };

  const mailtoHref = () => {
    const subject = values.subject.trim() || `Message from ${values.name.trim() || "your website"}`;
    const body = [
      values.message.trim(),
      "",
      `${values.name.trim()}${values.email.trim() ? ` (${values.email.trim()})` : ""}`,
    ].join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = ["name", "email", "subject", "message"].find(
      (name) => found[name]
    );
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }

    // NEXT_PUBLIC_ variables must be read as exact property names so Next.js
    // can inline them into the browser bundle
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");

    const sent = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };
    let timer;

    try {
      // EmailJS cannot be cancelled, so a timeout stops the wait instead
      const timeout = new Promise((_, reject) => {
        timer = window.setTimeout(
          () => reject(new Error("EmailJS request timed out")),
          SEND_TIMEOUT_MS
        );
      });

      const response = await Promise.race([
        emailjs.send(
          serviceId,
          templateId,
          {
            name: sent.name,
            email: sent.email,
            subject: sent.subject,
            message: sent.message,
          },
          { publicKey }
        ),
        timeout,
      ]);

      // Only an explicit 200 from EmailJS counts as sent
      if (response?.status !== 200) {
        throw new Error(`EmailJS returned status ${response?.status}`);
      }

      if (!mountedRef.current) {
        onSent?.();
        return;
      }
      setSentTo({ name: sent.name, email: sent.email });
      setStatus("sent");
      const empty = { name: "", email: "", subject: "", message: "" };
      setValues(empty);
      setTouched({});
      setErrors({});
      onSent?.();
    } catch (error) {
      // The typed values stay in the form so the visitor can retry
      if (!mountedRef.current) return;
      setStatus("failed");
    } finally {
      window.clearTimeout(timer);
    }
  }

  /* ---------------------------- Sent ---------------------------- */

  if (status === "sent") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        className="flex flex-col items-start gap-6 outline-none"
      >
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full bg-sage-tint text-sage-deep"
        >
          <Check className="size-6" strokeWidth={1.5} />
        </span>
        <div className="flex flex-col gap-3">
          {inline ? (
            <h3 className="type-display-m text-ink">Message sent</h3>
          ) : (
            <h2 id={titleId} className="type-display-m text-ink">
              Message sent
            </h2>
          )}
          <p role="status" className="type-body max-w-[44ch] text-graphite">
            Thank you{sentTo.name ? `, ${sentTo.name.split(" ")[0]}` : ""}. I
            will reply to {sentTo.email}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {inline ? null : <Button onClick={onClose}>Close</Button>}
          <Button variant="secondary" onClick={() => setStatus("idle")}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  /* ---------------------------- Form ---------------------------- */

  const sending = status === "sending";

  return (
    <form data-contact-form="" noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {inline ? null : (
      <header className="flex flex-col gap-3">
        <p className="type-note flex items-center gap-3 text-mute">
          <span aria-hidden="true" className="flex gap-0.5">
            <span className="size-1.5 bg-accent" />
            <span className="size-1.5 bg-sage" />
          </span>
          Get in touch
        </p>
        <h2 id={titleId} className="type-display-m text-ink">
          Let&rsquo;s talk about your project
        </h2>
        <p className="type-body max-w-[46ch] text-graphite">
          Tell me what you need. I read every message and reply by email.
        </p>
      </header>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          placeholder="Your name"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          onBlur={blur("name")}
          error={touched.name || errors.name ? errors.name : undefined}
          inputRef={refs.name}
          fieldId={fieldId("name")}
        />
        <Field
          label="Email"
          name="email"
          placeholder="you@example.com"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          onBlur={blur("email")}
          error={touched.email || errors.email ? errors.email : undefined}
          inputRef={refs.email}
          fieldId={fieldId("email")}
        />
      </div>

      <div role="group" aria-labelledby={`${uid}-topics`} className="flex flex-col gap-3">
        <p id={`${uid}-topics`} className="type-ui font-medium text-ink">
          What is it about?
        </p>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => {
            const selected = values.subject.trim() === topic;
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={selected}
                onClick={() => pickTopic(topic)}
                className={cn(
                  "type-ui rounded-full border px-4 py-2 transition-colors duration-200",
                  selected
                    ? "border-accent bg-accent text-white"
                    : "border-ink/15 bg-white text-graphite can-hover:border-accent can-hover:text-accent"
                )}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <Field
        label="Subject"
        name="subject"
        placeholder="A short subject"
        value={values.subject}
        onChange={update("subject")}
        onBlur={blur("subject")}
        error={touched.subject || errors.subject ? errors.subject : undefined}
        inputRef={refs.subject}
        fieldId={fieldId("subject")}
      />

      <Field
        label="Message"
        name="message"
        placeholder="Tell me about your project, your timeline and anything else I should know."
        hint={`${values.message.length} / ${LIMITS.message}`}
        multiline
        value={values.message}
        onChange={update("message")}
        onBlur={blur("message")}
        error={touched.message || errors.message ? errors.message : undefined}
        inputRef={refs.message}
        fieldId={fieldId("message")}
      />

      {/* Status messages. The container is always rendered so screen
          readers pick up changes to it. */}
      <div aria-live="polite" className="empty:hidden">
        {sending ? (
          <p className="type-ui flex items-center gap-2 text-mute">
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            Sending your message&hellip;
          </p>
        ) : null}
      </div>

      {status === "failed" ? (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-accent/40 bg-accent-tint p-4"
        >
          <p className="type-ui text-ink">
            Your message could not be sent. Nothing was lost, so you can try
            again.
          </p>
          <a
            href={mailtoHref()}
            className="type-ui inline-flex items-center gap-2 self-start text-accent underline decoration-accent/30 underline-offset-4 can-hover:decoration-accent"
          >
            <Mail aria-hidden="true" className="size-4" />
            Or email {site.email}
          </a>
        </div>
      ) : null}

      {status === "unconfigured" ? (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-accent/40 bg-accent-tint p-4"
        >
          <p className="type-ui text-ink">
            The email service is not set up on this site yet, so your message
            was not sent.
          </p>
          <a
            href={mailtoHref()}
            className="type-ui inline-flex items-center gap-2 self-start text-accent underline decoration-accent/30 underline-offset-4 can-hover:decoration-accent"
          >
            <Mail aria-hidden="true" className="size-4" />
            Email me instead (opens your email app)
          </a>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" icon="right" disabled={sending}>
          {sending ? "Sending" : "Send message"}
        </Button>
        <Button
          href={whatsappHref()}
          external
          variant="secondary"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />
            Chat on WhatsApp
          </span>
          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </Button>
      </div>

      <p className="type-note flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule pt-5 text-mute">
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center gap-2 text-ink underline decoration-ink/30 underline-offset-4 can-hover:decoration-ink"
        >
          <Mail aria-hidden="true" className="size-3.5" />
          {site.email}
        </a>
        <a
          href={`tel:${site.phone}`}
          className="inline-flex items-center gap-2 text-ink underline decoration-ink/30 underline-offset-4 can-hover:decoration-ink"
        >
          <Phone aria-hidden="true" className="size-3.5" />
          {site.phoneDisplay}
        </a>
      </p>
    </form>
  );
}
