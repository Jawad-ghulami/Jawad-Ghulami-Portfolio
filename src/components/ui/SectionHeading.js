import AnimatedText from "@/components/ui/AnimatedText";
import { cn } from "@/lib/utils";


export default function SectionHeading({
  id,
  label,
  title,
  as = "h2",
  children,
  className,
}) {
  return (
    <header className={cn("flex flex-col gap-4 md:gap-5", className)}>
      {label ? <p className="type-note text-accent">{label}</p> : null}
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
