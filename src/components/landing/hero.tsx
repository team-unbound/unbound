"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Scribble } from "@/components/ui/scribble";

/** Full-screen photo of the packed panel, headline bottom left. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The photo trails the page and the words leave first.
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "24%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, still ? 1 : 0]);

  return (
    <section ref={ref} className="relative flex min-h-[calc(100svh-var(--topbar-h))] items-end overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: photoY }}>
        <Image
          src="/photos/panel-room.jpg"
          alt="A packed room listening to the panel at the Unbound Hackathon"
          fill
          priority
          sizes="100vw"
          className="hero-zoom object-cover object-[35%_center] grayscale sm:object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/45 to-canvas/10" />

      <motion.div className="shell relative pb-14 pt-32 sm:pb-20" style={{ y: textY, opacity: textOpacity }}>
        <h1 className="max-w-[14ch] text-[clamp(2.75rem,7.5vw,6rem)] leading-[0.98] tracking-[-0.04em] text-balance">
          {["Find", "your", "people.", "Build", "something"].map((word, i) => (
            <span key={word}>
              <span className="word" style={{ animationDelay: `${i * 0.08}s` }}>
                {word}
              </span>{" "}
            </span>
          ))}
          <span className="word" style={{ animationDelay: "0.4s" }}>
            <Scribble>real.</Scribble>
          </span>
        </h1>
        <div className="rise mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between [animation-delay:0.5s]">
          <p className="max-w-[50ch] text-body-lg text-fg text-pretty">
            Unbound is where students, young founders, and creators find the
            people who take their ideas as seriously as they do.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/waitlist" className="btn btn-solid">
              Join the waitlist
            </Link>
            <Link href="/events" className="btn btn-ghost">
              See our events
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
