"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

const numbers = [
  { value: 500, suffix: "", label: "students at Unbound x YPLS Club" },
  { value: 50, suffix: "+", label: "builders signed up for the Unbound Hackathon" },
  { value: 300, suffix: "+", label: "builders at Terminal X26" },
  { value: 40, suffix: "+", label: "experts from tech, business and medicine" },
];

/** Counts up once on first view. The server renders the final figure. */
function Count({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });

  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [seen, value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function Numbers() {
  return (
    <section className="border-y border-line bg-fg text-canvas">
      <dl className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-16 lg:grid-cols-4">
        {numbers.map((n) => (
          <div key={n.label} className="flex flex-col-reverse items-center justify-end text-center">
            <dt className="mt-3 max-w-[20ch] text-body-sm">{n.label}</dt>
            <dd className="text-h1 font-semibold">
              <Count value={n.value} suffix={n.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
