import { Reveal } from "@/components/ui/reveal";

const rows = [
  {
    title: "Who it’s for",
    body: "Students, young founders and creators who are already making something, or badly want to.",
  },
  {
    title: "Show the work",
    body: "Half-finished counts. The people worth meeting are the ones already building something, not the ones waiting until it’s presentable.",
  },
  {
    title: "Small rooms, real people",
    body: "We’d rather run an event where thirty people actually talk than a hall where three hundred watch a slide deck.",
  },
];

export function What() {
  return (
    <section className="shell pb-section">
      <ul className="border-b border-line">
        {rows.map((row) => (
          <li key={row.title} className="border-t border-line">
            <Reveal className="group grid gap-4 py-10 transition-colors duration-300 hover:bg-fg hover:text-canvas md:grid-cols-2 md:px-6">
              <h2 className="text-h2">{row.title}</h2>
              <p className="max-w-[46ch] text-body-lg text-fg-muted text-pretty transition-colors duration-300 group-hover:text-canvas">
                {row.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
