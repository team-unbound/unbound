import { Scribble } from "@/components/ui/scribble";
import { PageHero } from "@/components/ui/page-hero";
import type { Metadata } from "next";
import Image from "next/image";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { team } from "@/lib/team";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team",
  description: "The people building Unbound.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero photo="/photos/countdown.jpg" title={<>The <Scribble>team</Scribble></>}>
        We run Unbound alongside our own studying and building.
      </PageHero>

      <Section>
        <ul className="grid grid-cols-3 gap-2 sm:gap-8">
          {team.map((member, i) => (
            <li key={member.name}>
              <Reveal delay={i * 0.1}>
                <figure
                  className={`paper group rounded-xl p-1.5 pb-3 sm:rounded-2xl sm:p-3 sm:pb-5 transition-transform duration-500 ease-out-expo hover:-translate-y-2 hover:rotate-0 ${
                    ["sm:-rotate-2", "sm:rotate-2", "sm:-rotate-1"][i % 3]
                  }`}
                >
                  <div className="overflow-hidden rounded-lg sm:rounded-xl">
                    {/* Decorative: the name follows immediately in the caption. */}
                    <Image
                      src={member.avatar}
                      alt=""
                      width={600}
                      height={600}
                      sizes="(min-width: 640px) 22rem, 33vw"
                      className="aspect-square w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <figcaption className="px-1 pt-2 sm:px-2 sm:pt-4">
                    <h2 className="text-body-sm font-semibold sm:text-h3">{member.name}</h2>
                    <p className="text-label text-fg-muted sm:text-body-sm">{member.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* One inbox for all three of us, so one button under the row rather
            than the same address repeated on every card. */}
        <Reveal className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          <CopyEmailButton
            email={siteConfig.contactEmail}
            className="btn btn-solid"
          >
            Email us
          </CopyEmailButton>
          <p className="text-body-sm text-fg-subtle">
            Copies{" "}
            <span className="font-mono text-fg-muted">
              {siteConfig.contactEmail}
            </span>{" "}
            to your clipboard.
          </p>
        </Reveal>
      </Section>

      <Section className="border-t border-line">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-h2 font-medium text-balance">
              Want to help run this?
            </h2>
            <p className="mt-3 max-w-lg text-body-lg text-fg-muted text-pretty">
              We&rsquo;re always looking for people to host events, write, or
              build the product with us. Send us a note about what you&rsquo;d
              want to take on.
            </p>
          </div>
          <CopyEmailButton
            email={siteConfig.contactEmail}
            className="btn btn-ghost shrink-0"
          >
            Copy our email
          </CopyEmailButton>
        </Reveal>
      </Section>
    </>
  );
}
