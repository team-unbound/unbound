"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";

type Photo = { src: string; alt: string; label: string; w?: number; h?: number };

const HACKATHON = "Unbound Hackathon";
const X26 = "Terminal X26 · Photo: CANtutor";
const YPLS = "Unbound x YPLS Club · Photo: YPLS";

// Events alternate, so no two neighbours come from the same day.
const photos: Photo[] = [
  { src: "x26-hall", label: X26, alt: "A packed lecture hall" },
  { src: "audience", label: HACKATHON, alt: "A full room watching the panel" },
  { src: "ypls-room", label: YPLS, alt: "The full summit hall at Arcadian Court", w: 800, h: 320 },
  { src: "x26-cheque", label: X26, alt: "A crowd around the winners' cheque" },
  { src: "countdown", label: HACKATHON, alt: "Teams building while the countdown runs" },
  { src: "ypls-hall", label: YPLS, alt: "A keynote in front of the whole room", w: 800, h: 320 },
  { src: "tables", label: HACKATHON, alt: "Packed tables at the hackathon" },
];

/** A slow, endless strip of photos. Still and scrollable with reduced motion. */
export function Moments() {
  const still = useReducedMotion();
  const paused = useRef(false);
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  // Scrolling the page pushes the strip along faster, then it settles.
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const x = useTransform(offset, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (still || paused.current) return;
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 300, 6);
    // One full set of photos every 80 seconds at rest.
    offset.set(offset.get() - (50 / 80_000) * Math.min(delta, 50) * boost);
  });

  return (
    <div className="overflow-hidden motion-reduce:overflow-x-auto">
      <motion.ul
        className="flex w-max"
        style={{ x }}
        onPointerEnter={() => (paused.current = true)}
        onPointerLeave={() => (paused.current = false)}
      >
        {[...photos, ...photos].map((photo, i) => (
          <li key={i} aria-hidden={i >= photos.length} className="relative pr-4">
            <Image
              src={`/photos/${photo.src}.jpg`}
              alt={i < photos.length ? photo.alt : ""}
              width={photo.w ?? 2200}
              height={photo.h ?? 1468}
              loading="eager"
              sizes="(min-width: 640px) 27rem, 16rem"
              className="h-44 w-auto max-w-none rounded-xl grayscale transition duration-500 hover:grayscale-0 sm:h-72"
            />
            
              <span className="absolute bottom-2 left-2 rounded-md bg-canvas/80 px-2 py-1 text-label">
                {photo.label}
              </span>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
