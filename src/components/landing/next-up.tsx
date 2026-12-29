import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { WAITLIST_PATH } from "@/lib/waitlist";

const items = [
  {
    title: "The Unbound app",
    body: "It’s coming. Get on the list and we’ll tell you when it’s live.",
    href: WAITLIST_PATH,
    cta: "Join the waitlist",
  },
  {
    title: "More events",
    body: "Nothing confirmed yet. The newsletter hears first.",
    href: "/newsletter",
    cta: "Get the newsletter",
  },
];

export function NextUp() {
  return (
    <section className="shell py-section">
      <Reveal>
        <h2 className="text-h2">What’s next</h2>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {items.map((item, i) => (
          <Reveal key={item.href} delay={i * 0.08}>
            <div className="flex h-full flex-col items-start rounded-2xl border border-line bg-surface p-8">
              <h3 className="text-h3 font-semibold">{item.title}</h3>
              <p className="mt-3 mb-8 max-w-[36ch] text-body-sm text-fg-muted">{item.body}</p>
              <Link href={item.href} className="btn btn-ghost mt-auto">
                {item.cta}
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
