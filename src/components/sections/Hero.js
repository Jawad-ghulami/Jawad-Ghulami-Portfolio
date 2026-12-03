"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Pause, Play } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";
import Button from "@/components/ui/Button";
import ContactTrigger from "@/components/ui/ContactTrigger";
import HeroStack from "@/components/ui/HeroStack";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { ease } from "@/lib/motion";

/*
 * Hero.
 *
 * The display headline is the dominant element. The rotating word names
 * the layer the stack highlights (0 interface, 1 server side, 2 data
 * layer, 3 deployment).
 *
 * Desktop grid (xl): 12 columns. The text takes columns 1-8 and the stack
 * columns 7-12, so they overlap on purpose in columns 7-8. BOTH items have
 * an explicit start column; without it the grid auto-places the text into
 * new implicit columns and squeezes the stack.
 *
 * Rotating word:
 *  - all words share one grid cell, so the width is the widest word and
 *    nothing shifts when the word changes;
 *  - the visual words are aria-hidden; a static sentence for screen
 *    readers lists every layer once, and nothing is announced live;
 *  - a real pause/resume button works with mouse, keyboard and touch.
 *    Pausing keeps the current word; resuming continues the cycle;
 *  - a mouse hovering the line also pauses it, as an extra only (never
 *    the sole mechanism);
 *  - it pauses while the tab is hidden;
 *  - with reduced motion it stays on the first word and the control is
 *    hidden with CSS (motion-reduce:hidden), not with JavaScript, so
 *    server and client markup stay identical.
 */

const focusWords = ["interface", "server side", "data layer", "deployment"];

function RotatingWord({ words, active, reduce }) {
  const previous = (active - 1 + words.length) % words.length;

  return (
    <span
      aria-hidden="true"
      className="relative -my-[0.1em] inline-grid overflow-hidden py-[0.1em] align-bottom text-accent"
    >
      {words.map((word, index) => {
        const state =
          index === active ? "active" : index === previous ? "exit" : "idle";

        const target =
          state === "active"
            ? { y: "0%", opacity: 1 }
            : state === "exit"
              ? { y: "-100%", opacity: 0 }
              : { y: "100%", opacity: 0 };

        const transition =
          reduce || state === "idle"
            ? { duration: 0 }
            : state === "active"
              ? { duration: 0.45, ease: ease.outExpo, delay: 0.08 }
              : { duration: 0.35, ease: ease.inOut };

        return (
          <motion.span
            key={word}
            className="col-start-1 row-start-1 whitespace-nowrap"
            initial={false}
            animate={target}
            transition={transition}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}

function HeroGuides() {
  const lines = [
    "left-0",
    "left-1/4 hidden md:block",
    "left-2/4 hidden md:block",
    "left-3/4 hidden md:block",
    "right-0",
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="container-page h-full">
        <div className="relative h-full">
          {lines.map((position, index) => (
            <motion.span
              key={position}
              data-reveal=""
              className={`absolute top-0 h-full w-px origin-top bg-rule ${position}`}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.04,
                ease: ease.inOut,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const paused = userPaused || hoverPaused;

  // Pausing clears the interval but never touches `active`, so the current
  // word is kept. Resuming starts a new interval and the cycle continues.
  useEffect(() => {
    if (reduce || paused) return undefined;

    const isDesktop = window.matchMedia("(min-width: 810px)").matches;
    const interval = window.setInterval(
      () => {
        if (document.visibilityState === "visible") {
          setActive((value) => (value + 1) % focusWords.length);
        }
      },
      isDesktop ? 2200 : 2500
    );

    return () => window.clearInterval(interval);
  }, [reduce, paused]);

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate pt-24 pb-14 md:pt-32 md:pb-16 xl:flex xl:min-h-[min(100dvh,820px)] xl:items-center xl:pt-28 xl:pb-16"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
      />
      <HeroGuides />

      <div className="container-page relative grid gap-10 md:gap-12 xl:grid-cols-12 xl:gap-x-8">
        {/* Text: columns 1-8 */}
        <div className="relative z-10 flex min-w-0 flex-col gap-8 md:gap-10 xl:col-span-8 xl:col-start-1 xl:row-start-1">
          <h1 id="home-title" className="flex flex-col gap-6 md:gap-8">
            <Reveal
              as="span"
              immediate
              delay={0.12}
              className="type-note flex flex-wrap items-center gap-x-3 gap-y-1"
            >
              <span aria-hidden="true" className="flex gap-0.5">
                <span className="size-1.5 bg-accent" />
                <span className="size-1.5 bg-sage" />
              </span>
              <span className="text-ink">Jawad Ghulami</span>
              <span aria-hidden="true" className="text-mute">
                /
              </span>
              <span className="sr-only">, </span>
              <span className="text-mute">Full-Stack Web Developer</span>
              <span className="sr-only">. </span>
            </Reveal>

            <AnimatedText
              as="span"
              text="Websites, front to back."
              trigger="load"
              delay={0.2}
              duration={0.65}
              blur
              className="type-display-xl block text-ink"
            />
          </h1>

          <Reveal
            immediate
            delay={0.55}
            className="flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <p
              className="type-heading text-ink"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHoverPaused(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setHoverPaused(false);
              }}
            >
              <span aria-hidden="true">Working across the </span>
              <RotatingWord words={focusWords} active={active} reduce={reduce} />
              <span className="sr-only">
                Working across the interface, server side, data layer and
                deployment.
              </span>
            </p>

            <button
              type="button"
              data-js-only=""
              aria-label={
                userPaused ? "Resume rotating text" : "Pause rotating text"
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
          </Reveal>

          <Reveal immediate delay={0.62}>
            <p className="type-body-l max-w-[46ch] text-graphite">
              I build modern, responsive and user-friendly websites with React,
              Next.js and Tailwind CSS, and I am developing my backend
              engineering skills.
            </p>
          </Reveal>

          <Reveal
            immediate
            delay={0.7}
            className="flex flex-wrap items-center gap-x-6 gap-y-5"
          >
            <div className="flex flex-wrap gap-3">
              <Button href="#work" icon>
                View My Work
              </Button>
              <ContactTrigger variant="secondary">Contact Me</ContactTrigger>
            </div>
            {site.links.resume ? (
              <a
                href={site.links.resume}
                download
                className="type-ui inline-flex items-center gap-2 text-accent underline decoration-accent/30 underline-offset-4 transition-colors can-hover:decoration-accent"
              >
                <Download aria-hidden="true" className="size-4" />
                Download résumé
              </a>
            ) : null}
          </Reveal>
        </div>

        {/* Visual: columns 7-12 on desktop, overlapping the text in 7-8 */}
        <div className="relative z-0 mx-auto w-full max-w-[420px] min-w-0 md:mr-0 md:ml-auto md:max-w-[520px] xl:col-span-6 xl:col-start-7 xl:row-start-1 xl:self-center xl:max-w-[640px]">
          <HeroStack active={active} />
        </div>
      </div>
    </section>
  );
}
