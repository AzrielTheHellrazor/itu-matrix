"use client";

import React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TAGS = {
  div: motion.div,
  article: motion.article,
  section: motion.section,
  figure: motion.figure,
  dl: motion.dl,
  p: motion.p,
};

type RevealTag = keyof typeof TAGS;

export interface RevealProps {
  children: React.ReactNode;
  as?: RevealTag;
  className?: string;
  delay?: number;
  /** "up" rises into place, "left" sweeps in from the left. */
  from?: "up" | "left";
  "data-testid"?: string;
}

/** Fades, sharpens and slides its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  from = "up",
  "data-testid": testId,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = TAGS[as] as typeof motion.div;

  return (
    <Tag
      data-testid={testId}
      className={className}
      initial={{
        opacity: 0,
        filter: "blur(8px)",
        scale: 0.96,
        x: from === "left" ? -36 : 0,
        y: from === "up" ? 48 : 0,
      }}
      whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.8, delay, ease: REVEAL_EASE }
      }
    >
      {children}
    </Tag>
  );
}

/** Section heading whose words appear one after another when scrolled into view. */
export function RevealHeading({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: prefersReducedMotion ? 0 : 0.09 }}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${idx}-${word}`}>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, ease: REVEAL_EASE }
            }
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </motion.h2>
  );
}

const TILT_SPRING = { stiffness: 220, damping: 22, mass: 0.6 };

export interface TiltCardProps {
  children: React.ReactNode;
  as?: "div" | "article" | "section";
  className?: string;
  /** Maximum tilt in degrees; keep it low on wide or text-heavy cards. */
  maxTilt?: number;
  "data-testid"?: string;
}

/** Card that leans toward the mouse, with a glow tracing its border (white on dark, black on light). */
export function TiltCard({
  children,
  as = "div",
  className = "",
  maxTilt = 5,
  "data-testid": testId,
}: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), TILT_SPRING);
  const rotateY = useSpring(useMotionValue(0), TILT_SPRING);
  const Tag = TAGS[as] as typeof motion.div;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty("--glow-x", `${px * 100}%`);
    card.style.setProperty("--glow-y", `${py * 100}%`);
    if (prefersReducedMotion) return;
    rotateX.set((0.5 - py) * 2 * maxTilt);
    rotateY.set((px - 0.5) * 2 * maxTilt);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <Tag
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`glow-card h-full ${className}`}
    >
      {children}
    </Tag>
  );
}
