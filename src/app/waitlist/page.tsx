import { Scribble } from "@/components/ui/scribble";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";

export const metadata: Metadata = {
  title: "Waitlist",
};

export default function WaitlistPage() {
  return (
    <Section className="pt-40 lg:pt-48">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.04em] text-balance">
            the app&apos;s coming. get on the <Scribble>list.</Scribble>
          </h1>
          <p className="mt-6 max-w-md text-body-lg text-fg-muted text-pretty">
            a place for people who are building and still figuring it out. tell
            us a bit about you and we&apos;ll hit you up when it&apos;s live.
          </p>
          {/* Decorative: a stub that says what the form gets you. */}
          <div
            aria-hidden="true"
            className="paper mt-12 flex max-w-sm -rotate-3 overflow-hidden rounded-2xl shadow-2xl transition-transform duration-500 ease-out-expo hover:rotate-0 hover:scale-[1.03]"
          >
            <div className="flex-1 p-6">
              <p className="text-label text-fg-subtle">admit one</p>
              <p className="mt-2 text-h2 font-semibold">early access</p>
              <p className="mt-1 text-body-sm text-fg-muted">the unbound app</p>
            </div>
            <div className="flex items-center border-l-2 border-dashed border-line-strong px-5">
              <p className="rotate-180 font-mono text-label text-fg-muted [writing-mode:vertical-rl]">
                date: soon
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <WaitlistForm />
        </Reveal>
      </div>
    </Section>
  );
}
