"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

/** İTÜ in the site font, sized so its capitals (0.745em) are as tall as the logo letters. */
const ITU_FONT_SIZE = 308.7;
const ITU = [
  { char: "I", dottedChar: "İ", x: -58 },
  { char: "T", dottedChar: "T", x: 30.6 },
  { char: "U", dottedChar: "Ü", x: 201 },
];

/** Letters of the team logo (public/matrix-wordmark-dark.png) without the atom, in the image's pixel coordinates. */
const MATRIX = [
  "M497 376V146H541L623 266L705 146H749V376H697V238L641 320H605L549 238V376Z",
  "M779 376L870 146H922L1013 376H957L945 345L930 300L896 211L862 300L847 345L835 376Z",
  "M1000 146H1199V195H1126V376H1073V195H1000Z",
  "M1235 376V146H1335C1385 146 1420 180 1420 228C1420 260 1402 286 1376 296L1424 376H1363L1322 305V261C1352 261 1367 248 1367 226C1367 203 1352 191 1327 191H1287V376Z",
  "M1466 146H1519V376H1466Z",
  "M1559 146H1619L1667 221L1717 146H1776L1702 258L1779 376H1718L1667 298L1616 376H1556L1633 258Z",
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** "İTÜ MATRIX" (or "ITU MATRIX") in the current text color: ITU in the site font, MATRIX in the logo lettering. */
export function MatrixWordmark({
  dotted,
  revealed,
  animated,
  delay = 0,
}: {
  /** Turkish spelling, with the dots on İ and Ü. */
  dotted: boolean;
  revealed: boolean;
  animated: boolean;
  delay?: number;
}) {
  const id = useId();
  const clipId = `${id}-letters`;
  const bladeId = `${id}-blade`;

  const rise = (step: number) => ({
    initial: animated ? { y: 400 } : (false as const),
    animate: { y: revealed ? 0 : 400 },
    transition: animated
      ? { duration: 0.9, delay: delay + step * 0.05, ease: EASE }
      : { duration: 0 },
  });

  return (
    <svg
      viewBox="-38 146 1817 230"
      fill="currentColor"
      className="inline-block h-[0.71em] w-auto overflow-visible align-baseline"
    >
      {ITU.map((letter, idx) => (
        <motion.g key={letter.char} {...rise(idx)}>
          <text
            x={letter.x}
            y={376}
            fontSize={ITU_FONT_SIZE}
            fontWeight={800}
            letterSpacing={0}
          >
            {dotted ? letter.dottedChar : letter.char}
          </text>
        </motion.g>
      ))}
      {MATRIX.map((d, idx) => (
        <motion.g key={d} {...rise(ITU.length + idx)}>
          <path d={d} />
        </motion.g>
      ))}

      {/* A blade of light that crosses the letters once every 30 seconds */}
      <defs>
        <clipPath id={clipId}>
          {ITU.map((letter) => (
            <text
              key={letter.char}
              x={letter.x}
              y={376}
              fontSize={ITU_FONT_SIZE}
              fontWeight={800}
              letterSpacing={0}
            >
              {dotted ? letter.dottedChar : letter.char}
            </text>
          ))}
          {MATRIX.map((d) => (
            <path key={d} d={d} />
          ))}
        </clipPath>
        <linearGradient id={bladeId}>
          <stop offset="0" stopColor="#A855F7" stopOpacity="0" />
          <stop offset="0.36" stopColor="#A855F7" stopOpacity="0.6" />
          <stop offset="0.47" stopColor="#7C3AED" stopOpacity="0.95" />
          <stop offset="0.49" stopColor="#FFFFFF" />
          <stop offset="0.54" stopColor="#FFFFFF" />
          <stop offset="0.56" stopColor="#7C3AED" stopOpacity="0.95" />
          <stop offset="0.66" stopColor="#A855F7" stopOpacity="0.35" />
          <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className={revealed ? "wordmark-blade is-running" : "wordmark-blade"}>
          {/* Skewed 60° off vertical: the blade lies at 30° to the baseline */}
          <rect
            y={40}
            width={400}
            height={350}
            fill={`url(#${bladeId})`}
            transform="translate(-380 0) skewX(-60)"
          />
        </g>
      </g>
    </svg>
  );
}
