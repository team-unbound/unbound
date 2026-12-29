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
      className="relative grid items-center gap-8 overflow-hidden rounded-xl border border-line bg-surface p-6 sm:p-10 md:min-h-[72svh] md:grid-cols-[1.3fr_1fr] lg:p-16"
    >
      <div className="min-w-0">
        <time dateTime={event.dateTime} className="font-mono text-body-sm text-fg-subtle">
          {event.date}
        </time>
        <h3 className="mt-4 text-h1 text-balance">{event.title}</h3>
        {event.tagline ? (
          <p className="mt-3 text-h3 text-fg">{event.tagline}</p>
        ) : null}
        {event.description ? (
          <p className="mt-6 max-w-[52ch] text-body-lg text-fg-muted text-pretty">
            {event.description}
          </p>
        ) : null}
        {event.location ? (
          <p className="mt-4 text-body-sm text-fg-subtle">{event.location}</p>
        ) : null}
        <Link href={`/events/${event.slug}`} className="btn btn-ghost mt-8">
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
          sizes="(min-width: 768px) 24rem, 60vw"
          className="mx-auto max-h-[58svh] w-auto rounded-lg border border-line"
        />
      ) : null}
    </article>
  );
}
