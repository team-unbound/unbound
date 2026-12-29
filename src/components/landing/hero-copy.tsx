import Link from "next/link";

export const SUBHEAD =
  "Unbound is where students, young founders, and creators find the people who take their ideas as seriously as they do.";

export function HeroActions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Link href="/waitlist" className="btn btn-solid">
        Join the waitlist
      </Link>
      <Link href="/events" className="btn btn-ghost">
        See our events
      </Link>
    </div>
  );
}
