"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const FOLLOW_SPRING = { stiffness: 90, damping: 22, mass: 0.8 };

/** Fixed values (not random) so server and client render the same markup.
    x/y in % of the viewport, size in px, drift in px, duration/delay in s. */
const LIGHTS = [
  { x: 8, y: 18, size: 150, dx: 90, dy: -70, duration: 26, delay: -4, opacity: 0.5 },
  { x: 22, y: 72, size: 90, dx: -70, dy: -110, duration: 21, delay: -12, opacity: 0.6 },
  { x: 35, y: 38, size: 60, dx: 110, dy: 60, duration: 24, delay: -7, opacity: 0.55 },
  { x: 47, y: 86, size: 170, dx: 80, dy: -120, duration: 32, delay: -18, opacity: 0.4 },
  { x: 58, y: 14, size: 80, dx: -90, dy: 90, duration: 23, delay: -9, opacity: 0.6 },
  { x: 67, y: 55, size: 130, dx: 100, dy: -60, duration: 29, delay: -15, opacity: 0.5 },
  { x: 78, y: 28, size: 55, dx: -60, dy: 110, duration: 19, delay: -3, opacity: 0.7 },
  { x: 86, y: 78, size: 110, dx: -110, dy: -80, duration: 27, delay: -21, opacity: 0.55 },
  { x: 94, y: 44, size: 190, dx: -80, dy: 70, duration: 34, delay: -10, opacity: 0.4 },
];

/** Site background: graphene render, drifting lights and a light that follows the mouse. */
export function GrapheneBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const pointerOpacity = useMotionValue(0);

  const x = useSpring(pointerX, FOLLOW_SPRING);
  const y = useSpring(pointerY, FOLLOW_SPRING);
  const opacity = useSpring(pointerOpacity, { stiffness: 60, damping: 20 });
  // The lattice inside the spotlight moves the opposite way, so it stays
  // aligned with the backdrop while only the lit area travels.
  const latticeX = useTransform(x, (v) => -v);
  const latticeY = useTransform(y, (v) => -v);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (pointerOpacity.get() === 0) {
        // Appear under the cursor instead of flying in from the corner.
        x.jump(e.clientX);
        y.jump(e.clientY);
      }
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      pointerOpacity.set(1);
    };
    const handleLeave = () => pointerOpacity.set(0);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      pointerOpacity.set(0);
    };
  }, [prefersReducedMotion, pointerX, pointerY, pointerOpacity, x, y]);

  return (
    <div aria-hidden="true" className="graphene-backdrop">
      <div className="graphene-lights">
        {LIGHTS.map((light, idx) => (
          <span
            key={idx}
            style={
              {
                left: `${light.x}%`,
                top: `${light.y}%`,
                width: light.size,
                height: light.size,
                opacity: light.opacity,
                animationDuration: `${light.duration}s`,
                animationDelay: `${light.delay}s`,
                "--drift-x": `${light.dx}px`,
                "--drift-y": `${light.dy}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <motion.div className="graphene-spotlight" style={{ x, y, opacity }}>
        <motion.div
          className="graphene-spotlight-lattice"
          style={{ x: latticeX, y: latticeY }}
        />
      </motion.div>
    </div>
  );
}
