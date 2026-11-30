"use client";

import { motion } from "framer-motion";
import { ease, viewportOnce } from "@/lib/motion";

/*
 * Word-by-word masked reveal.
 *
 * - Accessible: the full text is exposed once through an sr-only span;
 *   the animated words are aria-hidden.
 * - No layout shift: each word sits in an overflow-hidden mask that
 *   reserves its final space before animating.
 * - Hydration-safe: server and client render identical markup. Reduced
 *   motion and no-JS are handled in globals.css via [data-reveal], which
 *   forces the final visible state.
 *
 * Props
 *   text     string to animate
 *   as       "h1" | "h2" | "h3" | "p" | "span" | "div"
 *   trigger  "load" (on mount) | "view" (when scrolled into view, once)
 *   delay    seconds before the first word starts
 *   stagger  seconds between words
 *   blur     adds a ~2.5px blur-in; keep off for mobile and for body copy
 */
export default function AnimatedText({
  text,
  as = "span",
  trigger = "view",
  delay = 0,
  stagger = 0.05,
  duration = 0.8,
  blur = false,
  className,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.span;
  const words = text.split(" ");

  const hidden = {
    y: "105%",
    opacity: 0,
    ...(blur ? { filter: "blur(2.5px)" } : {}),
  };

  const shown = {
    y: "0%",
    opacity: 1,
    ...(blur ? { filter: "blur(0px)" } : {}),
    transition: { duration, ease: ease.outExpo },
  };

  const container = {
    hidden: {},
    shown: {
      transition: { delayChildren: delay, staggerChildren: stagger },
    },
  };

  const triggerProps =
    trigger === "load"
      ? { animate: "shown" }
      : { whileInView: "shown", viewport: viewportOnce };

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      {...triggerProps}
      {...rest}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="inline-block -my-[0.1em] overflow-hidden py-[0.1em] align-bottom">
              <motion.span
                data-reveal=""
                className="inline-block will-change-transform"
                variants={{ hidden, shown }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </MotionTag>
  );
}
