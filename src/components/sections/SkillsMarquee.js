"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { marqueeItems } from "@/data/skills";

const DESKTOP_SPEED = 60; // px per second
const MOBILE_SPEED = 40;
const MAX_DELTA = 100; // ms, caps frame gaps
const EASE_MS = 220; // time constant of the speed easing

const gap = "gap-[clamp(1.5rem,3vw,3.5rem)] pr-[clamp(1.5rem,3vw,3.5rem)]";

function Items() {
  return marqueeItems.map((item, index) => (
    <li
      key={item}
      data-marquee-item=""
      className={`flex shrink-0 items-center ${gap} motion-reduce:shrink`}
    >
      <span
        data-marquee-word=""
        className="font-display text-[length:clamp(2.25rem,1.4rem+3.6vw,5rem)] leading-[1.1] font-light tracking-[-0.03em] whitespace-nowrap text-ink [font-optical-sizing:auto] motion-reduce:whitespace-normal"
      >
        {item}
      </span>
      <span
        aria-hidden="true"
        className={`size-2 shrink-0 ${
          index % 4 === 0
            ? "bg-accent"
            : index % 4 === 2
              ? "bg-sage"
              : "bg-ink/25"
        }`}
      />
    </li>
  ));
}

export default function SkillsMarquee() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);

  const rootRef = useRef(null);
  const copyRef = useRef(null);
  const widthRef = useRef(0);
  const positionRef = useRef(0);
  const factorRef = useRef(1);
  const inViewRef = useRef(true);
  const hoverRef = useRef(false);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);

  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    reducedRef.current = Boolean(reduce);
  }, [reduce]);

  // Measure one copy's width (and re-measure when fonts or size change)
  useEffect(() => {
    const copy = copyRef.current;
    if (!copy) return undefined;

    const measure = () => {
      widthRef.current = copy.getBoundingClientRect().width;
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(copy);
    return () => observer.disconnect();
  }, []);

  // Only run while the band is visible
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const tick = useCallback(
    (_time, delta) => {
      const width = widthRef.current;
      if (reducedRef.current || !inViewRef.current || !width) return;

      const step = Math.min(delta, MAX_DELTA);
      const target = pausedRef.current || hoverRef.current ? 0 : 1;
      factorRef.current +=
        (target - factorRef.current) * (1 - Math.exp(-step / EASE_MS));

      const speed = window.innerWidth >= 810 ? DESKTOP_SPEED : MOBILE_SPEED;
      positionRef.current =
        (positionRef.current + (speed * factorRef.current * step) / 1000) %
        width;

      x.set(-positionRef.current);
    },
    [x],
  );

  useAnimationFrame(tick);

  return (
    <section
      ref={rootRef}
      aria-label="Skills and tools"
      className="border-y border-rule py-8 md:py-10"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") hoverRef.current = true;
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") hoverRef.current = false;
      }}
    >
      <div className="container-page flex items-center justify-between gap-4 pb-6">
        <p className="type-note text-mute">Skills and tools</p>
        <button
          type="button"
          data-js-only=""
          aria-label={
            userPaused ? "Resume scrolling skills" : "Pause scrolling skills"
          }
          onClick={() => setUserPaused((value) => !value)}
          className="relative inline-flex size-7 shrink-0 items-center justify-center rounded-[2px] border border-ink/25 text-ink transition-colors before:absolute before:-inset-2 before:content-[''] can-hover:border-ink focus-visible:border-ink motion-reduce:hidden"
        >
          {userPaused ? (
            <Play aria-hidden="true" className="size-3 fill-current" />
          ) : (
            <Pause aria-hidden="true" className="size-3 fill-current" />
          )}
        </button>
      </div>

      <div
        data-marquee-mask=""
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:[mask-image:none]"
      >
        <motion.div
          data-marquee-track=""
          style={{ x }}
          className="flex w-max will-change-transform motion-reduce:container-page motion-reduce:w-full motion-reduce:will-change-auto"
        >
          <ul
            ref={copyRef}
            data-marquee-copy=""
            className="flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:gap-y-4"
          >
            <Items />
          </ul>
          <ul
            aria-hidden="true"
            data-marquee-dupe=""
            className="flex shrink-0 items-center motion-reduce:hidden"
          >
            <Items />
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
