import { Scribble } from "@/components/ui/scribble";
import type { Metadata } from "next";
import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "Build notes, upcoming events and what Unbound is working on.",
};

const inside = [
  { title: "Who’s building", body: "What members are making, in their own words." },
  { title: "Where to be", body: "Early event invites." },
  { title: "Notes", body: "Short build notes." },
];

export default function NewsletterPage() {
  return (
    <Section className="pt-40 lg:pt-48">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.04em] text-balance">
              You’ve got <Scribble>mail.</Scribble>
            </h1>
            <p className="mt-6 mb-10 max-w-md text-body-lg text-fg-muted text-pretty">
              Our monthly newsletter: what we’re making and where to find us next.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <NewsletterForm />
          </Reveal>
        </div>

        {/* A preview of what an issue holds, drawn as a sheet of paper. */}
        <Reveal delay={0.16}>
          <div className="relative mx-auto max-w-md">
            <div aria-hidden="true" className="paper absolute inset-0 rotate-6 rounded-2xl opacity-40" />
            <article className="paper relative -rotate-3 rounded-2xl p-8 shadow-2xl transition-transform duration-500 ease-out-expo hover:rotate-0 hover:scale-[1.02]">
              <p className="border-b-2 border-fg pb-3 text-h2 font-semibold">The Unbound Letter</p>
              <p className="mt-2 text-label text-fg-subtle">Once a month. What’s inside:</p>
              <ul>
                {inside.map((part) => (
                  <li key={part.title} className="border-b border-line py-5 last:border-b-0">
                    <h2 className="text-h3 font-semibold">{part.title}</h2>
                    <p className="mt-1 text-body-sm text-fg-muted">{part.body}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
