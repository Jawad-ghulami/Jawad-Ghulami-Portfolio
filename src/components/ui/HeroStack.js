"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

/*
 * The exploded stack: three layers of a full-stack website (interface,
 * server, data) floating apart, with a dashed spine and a live dot for
 * deployment. It is an illustration; the code shown on the planes is
 * generic and describes no client's site.
 *
 * Visibility does not depend on JavaScript: the entrance is a CSS
 * animation (`stack-intro` in globals.css) that drives --stack-entrance.
 * If it never runs, --stack-entrance defaults to 1, the final state.
 * JavaScript only adds: scroll spread (--stack-scroll), the active-layer
 * highlight, and a subtle mouse tilt.
 *
 * Each transform has exactly one owner, so nothing conflicts:
 *   tilt wrapper   -> pointer rotateX / rotateY (mouse only)
 *   plane wrapper  -> translateY from CSS vars (entrance + scroll)
 *   lift wrapper   -> y + opacity for the active word (spring)
 *   plane face     -> static isometric transform, never animated
 *
 * All sizes inside the figure use container-query units (cqw), so the
 * composition scales with its box on every screen size.
 *
 * Props
 *   active  0 interface, 1 server, 2 data, 3 deployment
 */

const GAP = 30; // % of plane height between plane centres at full spread
const FACE_TRANSFORM = "perspective(1400px) rotateX(58deg) rotateZ(-32deg)";
const LIFT_SPRING = { type: "spring", stiffness: 140, damping: 22 };
const TILT_SPRING = { stiffness: 90, damping: 20 };
const TILT_DEGREES = 3;

const clamp = (value) => Math.min(1, Math.max(-1, value));

function InterfaceFace() {
  return (
    <div className="flex h-full flex-col justify-between p-[3.4cqw]">
      <div className="flex items-center justify-between">
        <span className="size-[2.2cqw] bg-ink" />
        <span className="flex gap-[1.4cqw]">
          <span className="h-[0.7cqw] w-[3cqw] bg-ink/30" />
          <span className="h-[0.7cqw] w-[3cqw] bg-ink/30" />
          <span className="h-[0.7cqw] w-[3cqw] bg-ink/30" />
        </span>
      </div>
      <div className="flex flex-col gap-[1.2cqw]">
        <span className="h-[3.4cqw] w-[78%] bg-ink" />
        <span className="h-[3.4cqw] w-[52%] bg-ink" />
      </div>
      <div className="flex flex-col gap-[0.9cqw]">
        <span className="h-[0.8cqw] w-[86%] bg-ink/20" />
        <span className="h-[0.8cqw] w-[64%] bg-ink/20" />
      </div>
      <div className="flex gap-[1.6cqw]">
        <span className="h-[3.6cqw] w-[11cqw] bg-ink" />
        <span className="h-[3.6cqw] w-[15cqw] border border-ink/25" />
      </div>
    </div>
  );
}

function ServerFace({ highlighted }) {
  return (
    <div className="flex h-full flex-col justify-center gap-[1.6cqw] p-[4cqw] font-mono text-[2.1cqw] leading-none whitespace-pre text-graphite">
      <span>
        <span
          className={cn(
            "transition-colors duration-500",
            highlighted ? "text-accent" : "text-ink"
          )}
        >
          GET
        </span>
        {"   /api/projects"}
      </span>
      <span>
        <span
          className={cn(
            "transition-colors duration-500",
            highlighted ? "text-accent" : "text-ink"
          )}
        >
          POST
        </span>
        {"  /api/contact"}
      </span>
      <span className="text-mute">{"{ ok: true }"}</span>
    </div>
  );
}

function DataFace() {
  const cells = Array.from({ length: 8 });

  return (
    <div className="grid h-full grid-cols-2 gap-[3cqw] p-[4cqw]">
      <div className="grid grid-cols-2 content-center gap-[1cqw]">
        {cells.map((_, index) => (
          <span
            key={index}
            className={cn("h-[2.4cqw]", index < 2 ? "bg-ink/30" : "bg-ink/10")}
          />
        ))}
      </div>
      <div className="flex flex-col justify-center gap-[1.2cqw] font-mono text-[2.1cqw] leading-none whitespace-pre text-graphite">
        <span>{"{"}</span>
        <span>{'  "id": 1,'}</span>
        <span>{'  "title": "..."'}</span>
        <span>{"}"}</span>
      </div>
    </div>
  );
}

/*
 * shift: -1 moves the plane up, +1 down, 0 stays. The distance comes from
 * the CSS variables, so the plane wrapper has no JavaScript-driven transform.
 */
function Plane({
  shift,
  name,
  stack,
  highlighted,
  dimmed,
  reduce,
  children,
}) {
  const wrapperStyle =
    shift === 0
      ? undefined
      : {
          transform: `translateY(calc((var(--stack-entrance, 1) + var(--stack-scroll, 0)) * ${shift * GAP}%))`,
        };

  return (
    <div
      className="absolute inset-x-0 top-[8%] bottom-0"
      style={wrapperStyle}
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          y: highlighted ? "-5%" : "0%",
          opacity: dimmed ? 0.5 : 1,
        }}
        transition={reduce ? { duration: 0 } : LIFT_SPRING}
      >
        <div
          className={cn(
            "absolute top-1/2 left-[10cqw] aspect-[4/3] w-[52cqw] -translate-y-1/2 border bg-white shadow-[0_2.5cqw_3cqw_-1.5cqw_rgba(31,27,23,0.22)] transition-colors duration-500",
            highlighted ? "border-accent" : "border-ink/15"
          )}
          style={{ transform: FACE_TRANSFORM }}
        >
          {children}
        </div>

        <div className="absolute top-1/2 right-0 left-[71cqw] flex -translate-y-1/2 items-center gap-[1.6cqw]">
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-[3cqw] shrink-0 transition-colors duration-500",
              highlighted ? "bg-accent" : "bg-ink/25"
            )}
          />
          <span className="flex flex-col gap-0.5">
            <span
              className={cn(
                "type-note transition-colors duration-500",
                highlighted ? "text-accent" : "text-mute"
              )}
            >
              {name}
            </span>
            <span className="type-note hidden text-mute md:block">{stack}</span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function HeroStack({ active = 0, className }) {
  const reduce = useReducedMotion();
  const frameRef = useRef(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = Boolean(reduce);
  }, [reduce]);

  // Scroll adds up to 25% extra spread. Reduced motion keeps it at 0.
  const { scrollY } = useScroll();
  const scrollExtra = useTransform(scrollY, (value) =>
    reducedRef.current
      ? 0
      : (Math.min(Math.max(value, 0), 600) / 600) * 0.25
  );

  // Subtle mouse tilt, measured against this component's own box
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(
    useTransform(pointerX, [-1, 1], [-TILT_DEGREES, TILT_DEGREES]),
    TILT_SPRING
  );
  const rotateX = useSpring(
    useTransform(pointerY, [-1, 1], [TILT_DEGREES, -TILT_DEGREES]),
    TILT_SPRING
  );

  const handlePointerMove = (event) => {
    // Mouse only: touch and pen input never tilt the stack
    if (reduce || event.pointerType !== "mouse" || !frameRef.current) return;

    // The frame is not rotated, so its rectangle is stable while tilting
    const rect = frameRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    pointerX.set(clamp(((event.clientX - rect.left) / rect.width) * 2 - 1));
    pointerY.set(clamp(((event.clientY - rect.top) / rect.height) * 2 - 1));
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const isDeploy = active === 3;
  const state = (index) => ({
    highlighted: active === index,
    dimmed: !isDeploy && active !== index,
  });

  return (
    <figure className={className}>
      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        <motion.div style={{ rotateX, rotateY, transformPerspective: 1100 }}>
          <motion.div
            role="img"
            aria-label="Illustration of a full-stack website as three layers: interface, server and data, with deployment above them."
            className="stack-intro relative aspect-[100/108] w-full [container-type:inline-size]"
            style={{ "--stack-scroll": scrollExtra }}
          >
            {/* Crop marks */}
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 size-3 border-t border-l border-accent/60"
            />
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 size-3 border-t border-r border-accent/60"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 size-3 border-b border-l border-accent/60"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 size-3 border-r border-b border-accent/60"
            />

            {/* Spine and live dot (deployment), behind the planes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <span
                className={cn(
                  "absolute top-[2%] bottom-0 left-[36cqw] border-l border-dashed transition-colors duration-500",
                  isDeploy ? "border-accent" : "border-accent/40"
                )}
              />
              <span
                className={cn(
                  "absolute top-0 left-[36cqw] size-2.5 -translate-x-1/2 rounded-full bg-accent",
                  isDeploy && "animate-blink"
                )}
              />
              <span
                className={cn(
                  "type-note absolute top-0 left-[39cqw] -translate-y-[18%] transition-colors duration-500",
                  isDeploy ? "text-accent" : "text-mute"
                )}
              >
                04 Deployment
              </span>
            </div>

            <Plane
              shift={1}
              name="03 Data"
              stack="MySQL, MongoDB"
              reduce={reduce}
              {...state(2)}
            >
              <DataFace />
            </Plane>

            <Plane
              shift={0}
              name="02 Server"
              stack="Node.js, Express, PHP"
              reduce={reduce}
              {...state(1)}
            >
              <ServerFace highlighted={active === 1} />
            </Plane>

            <Plane
              shift={-1}
              name="01 Interface"
              stack="React, Next.js, Tailwind CSS"
              reduce={reduce}
              {...state(0)}
            >
              <InterfaceFace />
            </Plane>
          </motion.div>
        </motion.div>
      </div>

      <figcaption className="type-note mt-5 text-mute">
        Fig. 01. The layers of a full-stack website, simplified.
      </figcaption>
    </figure>
  );
}
