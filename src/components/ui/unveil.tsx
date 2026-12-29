"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Wipes its content into view from the bottom, once. */
export function Unveil({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-80px" }}
    >
      {/* The clip sits on a child: a fully clipped element never counts as in view. */}
      <motion.div
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 },
          shown: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
        }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
