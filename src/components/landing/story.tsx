import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Unveil } from "@/components/ui/unveil";

export function Story() {
  return (
    <section className="shell grid items-center gap-10 py-section lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <h2 className="text-h2 text-balance">
          Building alone is a hard way to build anything.
        </h2>
        <p className="mt-6 max-w-[52ch] text-body-lg text-fg-muted text-pretty">
          Unbound started with a frustration a lot of us recognise. You have the
          idea, the late nights and more ambition than your timetable knows what
          to do with, and no one around you building at the same intensity.
        </p>
        <Link href="/about" className="btn btn-ghost mt-8">
          Read our story
        </Link>
      </Reveal>
      <Reveal delay={0.1}>
        <figure>
        <Unveil>
        <Image
          src="/photos/x26-crowd.jpg"
          alt="Builders filling the room at Terminal X26"
          width={2200}
          height={1467}
          sizes="(min-width: 1024px) 36rem, 100vw"
          className="h-auto w-full rounded-xl border border-line grayscale transition duration-700 hover:grayscale-0"
        />
        </Unveil>
          <figcaption className="mt-3 text-body-sm text-fg-subtle">
            Terminal X26 · Photo: CANtutor
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
