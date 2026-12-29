"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { EventPanel, type PanelEvent } from "./event-panel";

function Card({
  event,
  index,
  total,
  progress,
}: {
  event: PanelEvent;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Each card shrinks back a little as the ones after it slide over.
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.05],
  );

  return (
    <div
      className="md:sticky"
      style={{ top: `calc(6rem + var(--topbar-h) + ${index * 1.25}rem)` }}
    >
      <motion.div style={{ scale }} className="origin-top motion-reduce:!transform-none">
        <EventPanel event={event} />
      </motion.div>
    </div>
  );
}

export function EventStack({ events }: { events: PanelEvent[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="flex flex-col gap-8 md:gap-[18svh]">
      {events.map((event, index) => (
        <Card
          key={event.slug}
          event={event}
          index={index}
          total={events.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
