import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { team } from "@/lib/team";

export function People() {
  return (
    <section className="shell py-section">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-[18ch] text-h2 text-balance">
          Built by people doing the same thing you are.
        </h2>
        <Link href="/team" className="btn btn-ghost">
          Meet the team
        </Link>
      </Reveal>

      <ul className="mt-12 grid gap-6 sm:grid-cols-3">
        {team.map((member, i) => (
          <li key={member.name}>
            <Reveal delay={i * 0.08} className="group">
              <div className="overflow-hidden rounded-xl border border-line">
                <Image
                  src={member.avatar}
                  alt=""
                  width={600}
                  height={600}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="aspect-square w-full object-cover grayscale transition duration-700 ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <p className="mt-4 text-h3 font-semibold">{member.name}</p>
              <p className="text-body-sm text-fg-muted">{member.role}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
