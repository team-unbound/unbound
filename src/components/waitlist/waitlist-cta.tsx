import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { WAITLIST_PATH } from "@/lib/waitlist";

/** The app-waitlist call to action, identical wherever it appears. */
export function WaitlistCta() {
  return (
    <section className="shell py-section">
      <Reveal className="flex flex-col items-start justify-between gap-8 border-t border-line pt-16 md:flex-row md:items-end">
        <h2 className="max-w-[16ch] text-h1 text-balance">
          Get early access to the app
        </h2>
        <Link href={WAITLIST_PATH} className="btn btn-solid shrink-0">
          Join the waitlist
        </Link>
      </Reveal>
    </section>
  );
}
