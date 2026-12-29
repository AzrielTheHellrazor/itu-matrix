import React from "react";

const HIND_LEG =
  "M22 52C27 41 46 42 48 55C49 65 41 70 32 71L15 80C9 83 4 80 7 76C12 72 18 68 21 63C20 59 20 56 22 52Z";
const FRONT_LEG =
  "M68 52C76 49 84 53 90 60L104 70C108 74 104 78 99 76L83 69C74 67 67 61 68 52Z";

/** A white rabbit bounding from left to right along whatever width it is given. */
export function WhiteRabbit({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" data-testid="white-rabbit" className={`rabbit-track ${className}`}>
      <span className="rabbit-run">
        <span className="rabbit-shadow" />
        <svg viewBox="0 -6 116 92" className="rabbit-hop h-11 w-auto overflow-visible" fill="#fff">
          {/* Far side, in shade */}
          <g fill="#D8B4FE">
            <path d={HIND_LEG} transform="translate(7 -2)" className="rabbit-hind" />
            <path d={FRONT_LEG} transform="translate(5 -3)" className="rabbit-front" />
            <path d="M90 24C85 15 80 5 81 -5C91 0 99 11 99 24Z" />
          </g>
          <circle cx="14" cy="47" r="7.5" />
          {/* Body, neck and head */}
          <path d="M17 57C10 36 31 21 52 24C63 26 70 29 76 27C79 20 88 16 96 20C104 24 110 31 110 36C110 42 103 45 95 45C91 57 80 67 65 68C48 70 24 72 17 57Z" />
          <path d={HIND_LEG} className="rabbit-hind" />
          <path d={FRONT_LEG} className="rabbit-front" />
          <path d="M25 64C20 48 38 40 48 51" fill="none" stroke="#D8B4FE" strokeWidth="1.8" strokeLinecap="round" />
          <g className="rabbit-ear">
            <path d="M88 25C74 23 60 13 54 1C68 0 86 8 95 21Z" />
            <path d="M85 21C76 18 67 12 61 5C70 6 82 13 88 20Z" fill="#F0ABFC" />
          </g>
          <circle cx="97" cy="29" r="2.4" fill="#4C1D95" />
          <circle cx="97.8" cy="28.2" r="0.8" />
          <path d="M107.5 32.5C109.5 32.5 110.6 34 110 36C108 36 106.8 34.4 107.5 32.5Z" fill="#E879F9" />
        </svg>
      </span>
    </span>
  );
}
