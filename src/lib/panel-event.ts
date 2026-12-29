import type { PanelEvent } from "@/components/events/event-panel";
import type { UnboundEvent } from "@/db/schema";
import { formatEventDate, toDateTimeAttr } from "./format";
import { isRegistrationOpen } from "./registration";

export function toPanelEvent(event: UnboundEvent, past = false): PanelEvent {
  return {
    slug: event.slug,
    title: event.title,
    tagline: event.tagline,
    description: event.description,
    location: event.location,
    imageUrl: event.imageUrl,
    date: formatEventDate(event.startsAt),
    dateTime: toDateTimeAttr(event.startsAt),
    cta: !past && isRegistrationOpen(event.slug) ? "Sign up" : "See details",
  };
}
