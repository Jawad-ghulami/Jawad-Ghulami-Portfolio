"use client";

import { motion } from "framer-motion";
import { ease, viewportOnce } from "@/lib/motion";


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
