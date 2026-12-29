import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import type { PanelEvent } from "@/components/events/event-panel";

/** The short version: thumbnail, name, date. Details live on the event page. */
export function RecentEvents({ events }: { events: PanelEvent[] }) {
  return (
    <ul className="border-b border-line">
      {events.map((event, i) => (
        <li key={event.slug} className="border-t border-line">
          <Reveal delay={i * 0.06}>
            <Link
              href={`/events/${event.slug}`}
              className="group flex items-center gap-4 py-4 transition-colors duration-300 hover:bg-surface sm:gap-6 sm:px-3"
            >
              {event.imageUrl ? (
                <Image
                  src={event.imageUrl}
                  alt=""
                  width={192}
                  height={192}
                  sizes="96px"
                  className="size-16 shrink-0 rounded-lg border border-line object-cover transition-transform duration-500 ease-out-expo group-hover:scale-110 sm:size-24"
                />
              ) : null}
              <span className="min-w-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                <span className="block text-h3 font-semibold">{event.title}</span>
                <span className="mt-1 block text-body-sm text-fg-muted">
                  <time dateTime={event.dateTime}>{event.date}</time>
                </span>
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
