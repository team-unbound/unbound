/**
 * Adds or updates the events in event-updates.ts. Writes to whatever
 * DATABASE_URL points at.
 *
 *   npm run db:update-events
 */
import { getDb } from "./index";
import { eventUpdates } from "./event-updates";
import { events } from "./schema";

async function main() {
  for (const event of eventUpdates) {
    const { slug, ...fields } = event;
    await getDb()
      .insert(events)
      .values(event)
      .onConflictDoUpdate({
        target: events.slug,
        set: { ...fields, updatedAt: new Date() },
      });
    console.log(`Saved ${slug}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
