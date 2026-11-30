"use client";

import { motion } from "framer-motion";
import { ease, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/*
 * Reveal: a restrained scroll or load entrance for blocks.
 * Opacity uses the reported ~0.35s; the small lift uses a slower ease-out.
 * Use it sparingly, on key blocks only, not on every card.
 *
 * Hydration-safe: server and client render identical markup. Reduced
 * motion and no-JS are handled in globals.css via [data-reveal].
 *
 *   immediate  animate on mount instead of on scroll
 */
export function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  y = 12,
  immediate = false,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div;

  const target = { opacity: 1, y: 0 };
  const triggerProps = immediate
    ? { animate: target }
    : { whileInView: target, viewport: viewportOnce };

  return (
    <MotionTag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      {...triggerProps}
      transition={{
        opacity: { duration: 0.35, delay },
        y: { duration: 0.8, delay, ease: ease.outExpo },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/*
 * DrawRule: a hairline that draws from the left when scrolled into view.
 */
export function DrawRule({ className, delay = 0 }) {
  return (
    <motion.div
      data-reveal=""
      aria-hidden="true"
      className={cn("h-px w-full origin-left bg-rule", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.9, delay, ease: ease.inOut }}
    />
  );
}
