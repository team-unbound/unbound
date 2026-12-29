import Link from "next/link";
import { Logo } from "./logo";
import { siteConfig } from "@/lib/site";
import { InstagramIcon, LinkedInIcon, MailIcon, YouTubeIcon } from "./icons";
import { CopyEmailButton } from "./ui/copy-email-button";
import { Scribble } from "./ui/scribble";

const socials = [
  { href: siteConfig.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
  { href: siteConfig.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
];

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/team", label: "Team" },
      { href: "/newsletter", label: "Newsletter" },
    ],
  },
  {
    title: "Events",
    links: [
      { href: "/events/terminal-x26", label: "Terminal X26" },
      { href: "/events/unbound-x-ypls-club-2026", label: "Unbound x YPLS Club" },
      { href: "/events/unbound-hackathon-2026", label: "Unbound Hackathon" },
      { href: "/events", label: "All events" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { href: "/waitlist", label: "Join the waitlist" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#f7f5f0] text-fg [--color-canvas:#f7f5f0] [--color-fg-muted:#4a4a4a] [--color-fg:#0a0a0a] [--color-line-strong:#c9c6bd] [--color-line:#dedbd3]">
      <div className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-[14ch] text-h2 font-semibold text-balance">
              For students who <Scribble>build.</Scribble>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-body-sm font-semibold">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-2 text-body-sm text-fg-muted transition-[color,translate] duration-300 hover:translate-x-1 hover:text-fg"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-fg hover:text-canvas"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <CopyEmailButton
            email={siteConfig.contactEmail}
            className="inline-flex items-center gap-2 py-2 text-body-sm underline-offset-4 hover:underline"
          >
            <MailIcon className="h-4 w-4" />
            {siteConfig.contactEmail}
          </CopyEmailButton>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6 text-body-sm text-fg-muted">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <a href="#main" className="group inline-flex items-center gap-3">
            Back to top
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong transition-transform duration-300 group-hover:-translate-y-1"
            >
              &uarr;
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
