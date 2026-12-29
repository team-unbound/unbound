"use client";

import Image from "next/image";
import Link from "next/link";

export type PanelEvent = {
  slug: string;
  title: string;
  tagline: string | null;
  description: string | null;
  location: string | null;
  imageUrl: string | null;
  date: string;
  dateTime: string;
  cta: string;
};

export function EventPanel({ event }: { event: PanelEvent }) {
  return (
    <article
      className="relative grid items-center gap-6 overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-line-strong sm:p-8 md:grid-cols-[1fr_auto] md:gap-10"
    >
      <div className="min-w-0">
        <time dateTime={event.dateTime} className="font-mono text-body-sm text-fg-subtle">
          {event.date}
        </time>
        <h3 className="mt-4 text-h2 text-balance">{event.title}</h3>
        {event.tagline ? (
          <p className="mt-2 text-h3 text-fg">{event.tagline}</p>
        ) : null}
        {event.description ? (
          <p className="mt-4 max-w-[60ch] text-body-sm text-fg-muted text-pretty">
            {event.description}
          </p>
        ) : null}
        {event.location ? (
          <p className="mt-4 text-body-sm text-fg-subtle">{event.location}</p>
        ) : null}
        <Link href={`/events/${event.slug}`} className="btn btn-ghost mt-6">
          {event.cta}
          <span className="sr-only">: {event.title}</span>
        </Link>
      </div>
      {event.imageUrl ? (
        <Image
          src={event.imageUrl}
          alt=""
          width={1080}
          height={1350}
          sizes="14rem"
          className="order-first h-56 w-auto justify-self-start rounded-lg border border-line md:order-none md:h-72"
        />
      ) : null}
    </article>
  );
}
