/**
 * Event copy that hasn't been written to the database yet.
 *
 * `npm run db:update-events` writes it. Until then `next dev` overlays it on
 * whatever the database returns, so it can be previewed without touching the
 * live data. Delete this file and the overlay in queries.ts once it has run.
 */
export const eventUpdates = [
  {
    slug: "terminal-x26",
    title: "Terminal X26",
    tagline: "Build day in Toronto.",
    description:
      "A one-day student hackathon run by CANtutor, with Unbound as a sponsor. Students of all levels teamed up, built, and met founders and investors.",
    location: "Toronto Metropolitan University, Toronto",
    imageUrl: "/events/terminal-x26.jpeg",
    // The poster gives no hours; 10am to 6pm Eastern is a placeholder.
    startsAt: new Date("2026-11-28T15:00:00Z"),
    endsAt: new Date("2026-11-28T23:00:00Z"),
  },
  {
    slug: "unbound-x-ypls-club-2026",
    title: "Unbound x YPLS Club",
    tagline: "Making Access Easier.",
    description:
      "A summit with YPLS Club built around small tables: 500 students, 40 expert-led tables and 30+ industries, with speakers from tech, business and medicine.",
    location: "Arcadian Court, 401 Bay St, Toronto",
    imageUrl: "/events/event2.jpeg",
    startsAt: new Date("2026-10-03T13:00:00Z"),
    endsAt: new Date("2026-10-03T20:00:00Z"),
  },
  {
    slug: "unbound-hackathon-2026",
    title: "Unbound Hackathon",
    tagline: "Progress Is Proof.",
    description:
      "Our Waterloo Tech Week event. A panel with people who build for a living, then 90 minutes to make something and show the room. The first 50 spots filled in 72 hours.",
    location: "E7 Engineering, University of Waterloo",
    imageUrl: "/events/event1.jpeg",
    startsAt: new Date("2026-09-12T16:00:00Z"),
    endsAt: new Date("2026-09-12T20:00:00Z"),
  },
];
