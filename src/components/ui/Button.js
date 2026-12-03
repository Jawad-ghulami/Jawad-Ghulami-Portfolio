import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";


const variants = {
  primary: {
    root: "border-accent bg-accent text-white",
    fill: "bg-ink",
    rolled: "text-paper",
  },
  secondary: {
    root: "border-ink/25 bg-transparent text-ink can-hover:border-accent focus-visible:border-accent",
    fill: "bg-accent",
    rolled: "text-white",
  },
  // Accent button for dark surfaces: the fill wipes to paper
  onDark: {
    root: "border-accent bg-accent text-white",
    fill: "bg-paper",
    rolled: "text-footer",
  },
  light: {
    root: "border-paper/30 bg-transparent text-paper can-hover:border-paper focus-visible:border-paper",
    fill: "bg-paper",
    rolled: "text-footer",
  },
};

const sizes = {
  md: "h-[52px] px-7",
  sm: "h-10 px-5",
};

const motion = "duration-[450ms] ease-out-expo transition-transform";

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = false,
  external = false,
  type = "button",
  disabled = false,
  className,
  ...rest
}) {
  const style = variants[variant] ?? variants.primary;

  const rootClass = cn(
    "type-ui group relative inline-flex items-center justify-center overflow-hidden rounded-[2px] border",
    "transition-[transform,border-color] duration-150 active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-60",
    sizes[size] ?? sizes.md,
    style.root,
    className
  );

  let iconEl = null;
  if (icon === "right") {
    iconEl = (
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-[450ms] ease-out-expo can-hover-group:translate-x-1"
      />
    );
  } else if (icon) {
    iconEl = (
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-[450ms] ease-out-expo can-hover-group:translate-x-0.5 can-hover-group:-translate-y-0.5"
      />
    );
  }

  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 translate-y-full can-hover-group:translate-y-0 group-focus-visible:translate-y-0",
          motion,
          style.fill
        )}
      />
      <span className="relative z-10 block overflow-hidden">
        <span
          className={cn(
            "flex items-center gap-2 whitespace-nowrap can-hover-group:-translate-y-[120%] group-focus-visible:-translate-y-[120%]",
            motion
          )}
        >
          {children}
          {iconEl}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 flex translate-y-[120%] items-center justify-center gap-2 whitespace-nowrap can-hover-group:translate-y-0 group-focus-visible:translate-y-0",
            motion,
            style.rolled
          )}
        >
          {children}
          {iconEl}
        </span>
      </span>
    </>
  );

  if (href) {
    const isInternalPath =
      !external && href.startsWith("/") && !href.startsWith("//");

    if (isInternalPath) {
      return (
        <Link href={href} className={rootClass} {...rest}>
          {content}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={rootClass}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...rest}
      >
        {content}
        {external ? (
          <span className="sr-only"> (opens in a new tab)</span>
        ) : null}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={rootClass} {...rest}>
      {content}
    </button>
  );
}
