import Link from "next/link";
import { RecentEvents } from "@/components/landing/recent-events";
import { Hero } from "@/components/landing/hero";
import { Moments } from "@/components/landing/moments";
import { NextUp } from "@/components/landing/next-up";
import { Numbers } from "@/components/landing/numbers";
import { Quotes } from "@/components/landing/quotes";
import { People } from "@/components/landing/people";
import { Story } from "@/components/landing/story";
import { Reveal } from "@/components/ui/reveal";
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
      <Story />
      <Moments />

      {panels.length > 0 ? (
        <section className="shell py-section">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-h2">Events</h2>
            <Link href="/events" className="btn btn-ghost">
              All events
            </Link>
          </Reveal>
          <RecentEvents events={panels} />
        </section>
      ) : null}

      <Quotes />

      <NextUp />

      <People />
    </>
  );
}
