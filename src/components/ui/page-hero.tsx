import type { ReactNode } from "react";
import Image from "next/image";

/** The header every inner page opens on: a room photo behind a big title. */
export function PageHero({
  title,
  photo,
  children,
}: {
  title: ReactNode;
  photo?: string;
  children?: ReactNode;
}) {
  return (
    <header
      className={`relative flex items-end overflow-hidden border-b border-line pb-12 pt-40 lg:pb-16 ${
        photo ? "min-h-[62svh]" : "lg:pt-52"
      }`}
    >
      {photo ? (
        <>
          <Image
            src={photo}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-zoom object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/55 to-canvas/15" />
        </>
      ) : null}
      <div className="rise shell relative">
        <h1 className="max-w-[18ch] text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.04em] text-balance">
          {title}
        </h1>
        {children ? (
          <div className="mt-6 max-w-xl text-body-lg text-fg text-pretty">
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
