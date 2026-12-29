import { Scribble } from "@/components/ui/scribble";
import { PageHero } from "@/components/ui/page-hero";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { WaitlistCta } from "@/components/waitlist/waitlist-cta";
import { siteConfig } from "@/lib/site";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  YouTubeIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Unbound exists, who it's for, and what we're building for students, founders and creators.",
};

const socials = [
  {
    href: siteConfig.socials.instagram,
    label: "Instagram",
    handle: "@Unbound.x",
    Icon: InstagramIcon,
  },
  {
    href: siteConfig.socials.linkedin,
    label: "LinkedIn",
    handle: "become-unbound",
    Icon: LinkedInIcon,
  },
  {
    href: siteConfig.socials.youtube,
    label: "YouTube",
    handle: "@unbounding_",
    Icon: YouTubeIcon,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        photo="/photos/tables.jpg"
        title={<>About <Scribble>Unbound</Scribble></>}
      />

      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <SectionHeading title="Where this came from" />
          </Reveal>

          <Reveal
            delay={0.08}
            className="flex flex-col gap-6 text-body-lg text-fg-muted text-pretty"
          >
            <p>
              Unbound started with a frustration a lot of us recognise. You have
              the idea, the late nights and more ambition than your timetable
              knows what to do with, and no one around you building at the same
              intensity.
            </p>
            <p>
              So you do it alone. You lose momentum somewhere between the third
              rewrite and the semester ending, and the project stops.
            </p>
            <p>
              We started Unbound to be the room we were looking for: students,
              young founders and creators who are actually shipping, close
              enough to each other to help. A place where you can find the
              designer for your app, the co-founder for your idea, or just
              someone who understands why you&rsquo;re still awake.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              title="Get in touch"
              intro="Pitch us an event, ask about one, or tell us what you're building."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="divide-y divide-line border-y border-line">
              {socials.map(({ href, label, handle, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-5 py-5 transition-opacity hover:opacity-80"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-fg-muted transition-colors group-hover:text-fg" />
                    <span className="text-h3 font-medium">{label}</span>
                    <span className="ml-auto text-body-sm text-fg-subtle">
                      {handle}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <CopyEmailButton
                  email={siteConfig.contactEmail}
                  className="group flex w-full items-center gap-5 py-5 text-left transition-opacity hover:opacity-80"
                >
                  <MailIcon className="h-5 w-5 shrink-0 text-fg-muted transition-colors group-hover:text-fg" />
                  <span className="text-h3 font-medium">Email</span>
                  <span className="ml-auto hidden text-body-sm text-fg-subtle sm:inline">
                    {siteConfig.contactEmail}
                  </span>
                </CopyEmailButton>
              </li>
            </ul>

            <Link
              href="/team"
              className="mt-8 inline-flex items-center gap-2 text-body-sm text-fg underline-offset-4 hover:underline"
            >
              Meet the team
            </Link>
          </Reveal>
        </div>
      </Section>

      <WaitlistCta />
    </>
  );
}
