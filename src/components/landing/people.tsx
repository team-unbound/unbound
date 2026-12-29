import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { team } from "@/lib/team";

export function People() {
  return (
    <section className="shell py-section">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-[18ch] text-h2 text-balance">
          Who runs Unbound
        </h2>
        <Link href="/team" className="btn btn-ghost">
          Meet the team
        </Link>
      </Reveal>

      <ul className="mt-8 grid max-w-3xl grid-cols-3 gap-3 sm:mt-12 sm:gap-6">
        {team.map((member, i) => (
          <li key={member.name}>
            <Reveal delay={i * 0.08} className="group">
              <div className="overflow-hidden rounded-xl border border-line">
                <Image
                  src={member.avatar}
                  alt=""
                  width={600}
                  height={600}
                  sizes="(min-width: 640px) 16rem, 33vw"
                  className="aspect-square w-full object-cover grayscale transition duration-700 ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <p className="mt-3 text-body-sm font-semibold sm:text-h3">{member.name}</p>
              <p className="text-label text-fg-muted sm:text-body-sm">{member.role}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
