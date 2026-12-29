import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { isRegistrationClosed } from "@/lib/registration";
import { eventUpdates } from "./event-updates";
import { getDb, isDatabaseConfigured } from "./index";
import { events, type UnboundEvent } from "./schema";

/** Dev-only preview of event-updates.ts. Production reads the database alone. */
function withPendingUpdates(rows: UnboundEvent[]): UnboundEvent[] {
  if (process.env.NODE_ENV !== "development") return rows;

  const bySlug = new Map(rows.map((row) => [row.slug, row]));
  for (const update of eventUpdates) {
    const row = bySlug.get(update.slug);
    bySlug.set(update.slug, {
      id: update.slug,
      isPublished: true,
      createdAt: update.startsAt,
      updatedAt: update.startsAt,
      ...row,
      ...update,
    });
  }
  return [...bySlug.values()].sort((a, b) => +b.startsAt - +a.startsAt);
}

export type SplitEvents = {
  upcoming: UnboundEvent[];
  previous: UnboundEvent[];
};

/**
 * Published events split around `now`. A sold-out event goes under Previous
 * even before it starts: there's nothing left to sign up for. Returns empty
 * lists (rather than throwing) while DATABASE_URL is still a placeholder.
 */
export async function getSplitEvents(): Promise<SplitEvents> {
  if (!isDatabaseConfigured) return { upcoming: [], previous: [] };

  const now = new Date();

  // Newest first, which is Previous's order; Upcoming is reversed below.
  const rows = await getDb()
    .select()
    .from(events)
    .where(eq(events.isPublished, true))
    .orderBy(desc(events.startsAt));
  const published = withPendingUpdates(rows);

  const upcoming: UnboundEvent[] = [];
  const previous: UnboundEvent[] = [];
  for (const event of published) {
    const done = event.startsAt < now || isRegistrationClosed(event.slug);
    (done ? previous : upcoming).push(event);
  }

  return { upcoming: upcoming.reverse(), previous };
}

/**
 * A single published event by slug, or null.
 *
 * `past` is resolved here rather than in the page: reading the clock during a
 * component's render is both a lint error and a real hazard, since the value
 * would change between renders of the same request.
 */
export async function getEventBySlug(
  slug: string,
): Promise<(UnboundEvent & { past: boolean }) | null> {
  if (!isDatabaseConfigured) return null;

  const rows = await getDb()
    .select()
    .from(events)
    .where(and(eq(events.slug, slug), eq(events.isPublished, true)))
    .limit(1);
  const event = withPendingUpdates(rows).find((row) => row.slug === slug);

  if (!event) return null;
  return { ...event, past: event.startsAt.getTime() < Date.now() };
}
