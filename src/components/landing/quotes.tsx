import { Reveal } from "@/components/ui/reveal";

const quotes = [
  {
    text: "A true glimpse in what the youth of our city is capable of.",
    name: "Anees Chughtai",
    linkedin: "https://www.linkedin.com/in/anees-chughtai-488014328/",
  },
];

export function Quotes() {
  return (
    <section className="shell py-section">
      {quotes.map((quote) => (
        <Reveal key={quote.name}>
          <figure>
            <blockquote className="max-w-[22ch] text-h1 font-semibold text-balance">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-body-lg text-fg-muted">
              <a
                href={quote.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="underline underline-offset-4 hover:text-fg"
              >
                {quote.name}
              </a>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </section>
  );
}
