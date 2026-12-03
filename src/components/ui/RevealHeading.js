import ScrollReveal from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";


export default function RevealHeading({
  id,
  title,
  as: Heading = "h2",
  label,
  children,
  className,
  titleClassName = "type-display-l text-ink",
}) {
  const words = title.split(" ");

  return (
    <ScrollReveal
      as="header"
      className={cn("flex flex-col gap-4 md:gap-5", className)}
    >
      {label ? (
        <p
          data-sr="fade"
          style={{ "--i": 0 }}
          className="type-note text-accent"
        >
          {label}
        </p>
      ) : null}

      <Heading id={id} className={titleClassName}>
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="inline-block -my-[0.1em] overflow-hidden py-[0.1em] align-bottom">
              <span
                data-sr-word=""
                style={{ "--w": index }}
                className="inline-block"
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </Heading>

      {children ? (
        <div
          data-sr="fade"
          style={{ "--i": 3 }}
          className="type-body-l max-w-[52ch] text-graphite"
        >
          {children}
        </div>
      ) : null}
    </ScrollReveal>
  );
}