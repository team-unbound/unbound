"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/** The logo, edge to edge. Scrolling pulls the two halves apart. */
export function Break() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 0.4"],
  });
  const left = useTransform(scrollYProgress, [0.4, 1], [2, -2.5]);
  const right = useTransform(scrollYProgress, [0.4, 1], [-2, 2.5]);

  return (
    <div ref={ref} aria-hidden="true" className="shell py-section">
      <svg
        viewBox="0 0 44 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        className="w-full overflow-visible"
      >
        <motion.g style={{ x: left }}>
          <ellipse cx="8" cy="10" rx="7" ry="5" />
          <path d="M20 5.5 A 5.5 4.5 0 0 0 20 14.5" />
        </motion.g>
        <motion.g style={{ x: right }}>
          <path d="M24 5.5 A 5.5 4.5 0 0 1 24 14.5" />
          <ellipse cx="36" cy="10" rx="7" ry="5" />
        </motion.g>
      </svg>
    </div>
  );
}
