import Link from "next/link";
import { EventStack } from "@/components/events/event-stack";
import { Break } from "@/components/landing/break";
import { Hero } from "@/components/landing/hero";
import { Numbers } from "@/components/landing/numbers";
import { People } from "@/components/landing/people";
import { What } from "@/components/landing/what";
import { Statement } from "@/components/landing/statement";
import { Reveal } from "@/components/ui/reveal";
import { WaitlistCta } from "@/components/waitlist/waitlist-cta";
import { getSplitEvents } from "@/db/queries";
import { toPanelEvent } from "@/lib/panel-event";

export const revalidate = 300;

export default async function HomePage() {
  const { upcoming, previous } = await getSplitEvents();
  const panels = [
    ...upcoming.map((event) => toPanelEvent(event)),
    ...previous.map((event) => toPanelEvent(event, true)),
  ].slice(0, 3);

  return (
    <>
      <Hero />
      <Numbers />
      <Statement />
      <What />

      {panels.length > 0 ? (
        <section className="shell pb-section">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-h2">Events</h2>
            <Link href="/events" className="btn btn-ghost">
              All events
            </Link>
          </Reveal>
          <EventStack events={panels} />
        </section>
      ) : null}

      <People />
      <Break />

      <WaitlistCta />
    </>
  );
}
