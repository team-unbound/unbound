export const siteConfig = {
  name: "Unbound",
  tagline: "For students who build.",
  description:
    "Unbound is a community for students, young founders and creators who are building things.",
  url: "https://www.becomeunbound.org",
  /** Timezone event dates are displayed in. */
  timeZone: "America/Toronto",
  contactEmail: "beunbound.me@gmail.com",
  socials: {
    youtube: "https://youtube.com/@unbounding_",
    linkedin: "https://www.linkedin.com/company/become-unbound",
    instagram: "https://www.instagram.com/Unbound.x",
  },
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/waitlist", label: "Waitlist" },
] as const;
