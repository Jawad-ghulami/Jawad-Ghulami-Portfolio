import AnimatedText from "@/components/ui/AnimatedText";
import { cn } from "@/lib/utils";

/*
 * Section heading with an optional mono annotation and intro text.
 * Server component; only AnimatedText is a client component.
 *
 *   id     heading id, used by the section's aria-labelledby
 *   label  optional small proof-blue annotation above the title
 *   as     heading level, "h2" by default
 */
export default function SectionHeading({
  id,
  label,
  title,
  as = "h2",
  children,
  className,
}) {
  return (
    <header className={cn("flex flex-col gap-6", className)}>
      {label ? <p className="type-note text-proof">{label}</p> : null}
      <AnimatedText
        as={as}
        id={id}
        text={title}
        trigger="view"
        className="type-display-l text-ink"
      />
      {children ? (
        <div className="type-body-l max-w-[52ch] text-graphite">{children}</div>
      ) : null}
    </header>
  );
}
