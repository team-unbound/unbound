import type { MetadataRoute } from "next";
import { getSplitEvents } from "@/db/queries";
import { siteConfig } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { upcoming, previous } = await getSplitEvents();
  const paths = [
    "",
    "/about",
    "/events",
    "/team",
    "/newsletter",
    "/waitlist",
    ...[...upcoming, ...previous].map((event) => `/events/${event.slug}`),
  ];
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
