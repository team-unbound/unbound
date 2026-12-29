import { Reveal } from "@/components/ui/reveal";

const quotes: { text: string; name: string; linkedin?: string }[] = [
  {
    text: "A true glimpse in what the youth of our city is capable of.",
    name: "Anees Chughtai",
    linkedin: "https://www.linkedin.com/in/anees-chughtai-488014328/",
  },
  {
    text: "Unbound was a great experience. Loved the energy, the people, and being surrounded by others building cool things.",
    name: "Daniyal",
    linkedin: "https://www.linkedin.com/in/daniyal-mughal-3ab83832a/",
  },
  {
    text: "I enjoy how Unbound gave us an opportunity to gain insights of their work and network with startup founders and Waterloo student ambassadors. It was the fastest hackathon ever and my first as well.",
    name: "Bailee",
    linkedin: "https://www.linkedin.com/in/bailee-bai-2b2719393/",
  },
];

export function Quotes() {
  return (
    <section className="shell grid gap-12 py-section md:grid-cols-3 md:gap-10">
      {quotes.map((quote, i) => (
        <Reveal key={quote.name} delay={i * 0.08}>
          <figure className="flex h-full flex-col border-t border-line pt-8">
            <blockquote className="text-h3 font-semibold text-pretty">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-auto pt-6 text-body-lg text-fg-muted">
              {quote.linkedin ? (
                <a
                  href={quote.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline underline-offset-4 hover:text-fg"
                >
                  {quote.name}
                </a>
              ) : (
                quote.name
              )}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </section>
  );
}
