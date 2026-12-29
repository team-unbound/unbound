import { Scribble } from "@/components/ui/scribble";
import type { Metadata } from "next";
import Link from "next/link";
import { EventPanel } from "@/components/events/event-panel";
import { PageHero } from "@/components/ui/page-hero";
import { toPanelEvent } from "@/lib/panel-event";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getSplitEvents } from "@/db/queries";
import type { UnboundEvent } from "@/db/schema";
import { siteConfig } from "@/lib/site";
import { CopyEmailButton } from "@/components/ui/copy-email-button";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Hackathons and summits Unbound has run or backed.",
};

// Events change on their own schedule; don't serve a stale list forever.
export const revalidate = 300;

function EventList({ events, past }: { events: UnboundEvent[]; past?: boolean }) {
  return (
    <div className="mt-10 flex flex-col gap-8">
      {events.map((event) => (
        <Reveal key={event.id}>
          <EventPanel event={toPanelEvent(event, past)} />
        </Reveal>
      ))}
    </div>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center">
      <p className="text-body-sm text-fg-muted text-pretty">{children}</p>
    </div>
  );
}

export default async function EventsPage() {
  const { upcoming, previous } = await getSplitEvents();

  return (
    <>
      <PageHero photo="/photos/audience.jpg" title={<><Scribble>Events</Scribble></>}>
        Hackathons and summits we&rsquo;ve run or backed.
      </PageHero>

      <Section>
        <Reveal className="flex items-baseline justify-between gap-4">
          <h2 className="text-h2 font-medium">Upcoming</h2>
          <span className="font-mono text-body-sm text-fg-subtle">
            {String(upcoming.length).padStart(2, "0")}
          </span>
        </Reveal>

        {upcoming.length > 0 ? (
          <EventList events={upcoming} />
        ) : (
          <EmptyState>
            Nothing on the calendar right now.{" "}
            <Link
              href="/newsletter"
              className="text-fg underline underline-offset-4"
            >
              Join the newsletter
            </Link>{" "}
            and you&rsquo;ll hear about the next one first.
          </EmptyState>
        )}
      </Section>

      <Section className="!pt-0">
        <Reveal className="flex items-baseline justify-between gap-4">
          <h2 className="text-h2 font-medium text-fg-muted">Previous</h2>
          <span className="font-mono text-body-sm text-fg-subtle">
            {String(previous.length).padStart(2, "0")}
          </span>
        </Reveal>

        {previous.length > 0 ? (
          <EventList events={previous} past />
        ) : (
          <EmptyState>
            No past events yet, we&rsquo;re just getting started.{" "}
            <CopyEmailButton
              email={siteConfig.contactEmail}
              className="text-fg underline underline-offset-4"
            >
              Pitch us one
            </CopyEmailButton>
            .
          </EmptyState>
        )}
      </Section>
    </>
  );
}
