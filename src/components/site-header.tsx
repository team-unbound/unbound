"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Logo } from "./logo";
import { navLinks } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  // Stays true until the closing animation ends, so the bar doesn't turn
  // clear while the links are still on screen.
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuTransition = {
    duration: reduceMotion ? 0 : 0.5,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Scrim behind the open menu. The panel is only as tall as its links,
          so without this the page carries on immediately under it and the
          first line of hero copy gets sliced in half by the panel's edge.
          Opaque rather than a tint: at 95% the sliced line was still legible
          enough to read as a rendering fault. Sits below the header's z-50 so
          the menu itself stays crisp, and doubles as tap-outside-to-close. */}
      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-canvas md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={menuTransition}
          />
        )}
      </AnimatePresence>

      {/* The open menu needs a solid bar background rather than the scrolled
          bar's translucent one, or the hero headline reads straight through
          the links. The collapsed bar keeps the translucent treatment. */}
      <header
        // Sits below the waitlist bar, which sets --topbar-h when it's shown.
        className="fixed inset-x-0 top-(--topbar-h) z-50 px-3 pt-3"
      >
        {/* Clear over the hero, then a floating white pill. Swapping the colour
            variables turns everything inside it dark-on-light. */}
        <div
          className={`mx-auto max-w-5xl border px-3 transition-[background-color,border-color,box-shadow] duration-300 ${
            expanded ? "rounded-3xl" : "rounded-full"
          } ${
            expanded || scrolled
              ? "border-black/10 bg-[#f7f5f0] text-fg shadow-[0_14px_40px_-16px_rgb(0_0_0/0.7)] [--color-canvas:#f7f5f0] [--color-fg-muted:#4a4a4a] [--color-fg:#0a0a0a] [--color-line-strong:#c9c6bd] [--color-line:#dedbd3]"
              : "border-transparent"
          }`}
        >
        <div className="flex h-14 items-center justify-between pl-2">
          <Logo />

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Main"
            onPointerLeave={() => setHovered(null)}
          >
            {navLinks.filter((l) => l.href !== "/waitlist").map((link) => {
              const active = pathname === link.href;
              const lit = hovered ? hovered === link.href : active;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onPointerEnter={() => setHovered(link.href)}
                  className="relative rounded-full px-4 py-2 text-body-sm text-fg"
                >
                  {lit ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-fg/10"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/waitlist"
              className="btn btn-solid hidden !min-h-10 !rounded-full !px-5 !py-2 md:inline-flex"
            >
              Join the waitlist
            </Link>

            <button
              type="button"
              onClick={() => {
                setOpen((v) => !v);
                setExpanded(true);
              }}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong md:hidden"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path
                  d={open ? "M3 3l10 10M13 3L3 13" : "M2 5h12M2 11h12"}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence onExitComplete={() => setExpanded(false)}>
          {open && (
            <motion.div
              className="overflow-hidden md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={menuTransition}
            >
            <nav
              id="mobile-nav"
              className="px-2 pb-4"
              aria-label="Mobile"
            >
              <ul className="flex flex-col gap-1 border-t border-line pt-4">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-h3 text-fg-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </header>
    </>
  );
}
