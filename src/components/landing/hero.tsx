"use client";

import { useEffect, useRef } from "react";
import { HeroActions, SUBHEAD } from "./hero-copy";

/** A field of drifting points that link up around the pointer. */
function Field() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let dots: { x: number; y: number; vx: number; vy: number }[] = [];
    const pointer = { x: -999, y: -999 };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const d of dots) {
        if (!still) {
          d.x = (d.x + d.vx + width) % width;
          d.y = (d.y + d.vy + height) % height;
        }
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        const near = Math.max(0, 1 - Math.hypot(a.x - pointer.x, a.y - pointer.y) / 260);
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(255,255,255,${(1 - d / 130) * (0.14 + near * 0.7)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(255,255,255,${0.35 + near * 0.65})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.6 + near * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: Math.min(170, Math.round((width * height) / 8000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
      draw();
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", move);
    if (!still) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--topbar-h))] items-center overflow-hidden pt-20">
      <Field />
      <div className="shell relative flex flex-col items-center text-center [text-shadow:0_0_24px_#050505,0_0_8px_#050505]">
        <h1 className="rise max-w-[14ch] text-[clamp(3rem,8vw,6rem)] leading-[0.98] tracking-[-0.04em] text-balance">
          Find your people. Build something real.
        </h1>
        <p className="rise mt-8 max-w-[52ch] text-body-lg text-fg-muted text-pretty [animation-delay:0.15s]">
          {SUBHEAD}
        </p>
        <HeroActions className="rise mt-10 justify-center [animation-delay:0.3s] [text-shadow:none]" />
      </div>
    </section>
  );
}
