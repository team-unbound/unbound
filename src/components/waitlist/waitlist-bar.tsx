"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WAITLIST_PATH } from "@/lib/waitlist";

const MESSAGE = "the unbound app is coming. get on the waitlist";

/** Pages that already are the destination, or aren't for visitors. */
export function hidesWaitlistBar(pathname: string) {
  return (
    pathname === WAITLIST_PATH ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  );
}

/**
 * Sticky strip above the header, linking to the waitlist.
 *
 * Its presence sets --topbar-h (see globals.css), which the fixed header and
 * anything else measured from the top of the viewport offset by.
 */
export function WaitlistBar() {
  const pathname = usePathname();
  if (hidesWaitlistBar(pathname)) return null;

  return (
    <Link
      href={WAITLIST_PATH}
      data-waitlist-bar=""
      className="sticky top-0 z-50 flex h-(--topbar-h) items-center justify-center border-b border-line bg-surface px-4 text-body-sm text-fg-muted transition-colors hover:text-fg focus-visible:outline-offset-[-2px]"
    >
      <span className="truncate">{MESSAGE}</span>
    </Link>
  );
}
