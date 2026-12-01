import { faq } from "@/content/faq";
import { SectionLabel, h2 } from "./ui";

export default function Faq() {
  return (
    <section id="duvidas" className="bg-bone text-night">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.3fr] md:px-8 md:py-32">
        <div>
          <SectionLabel n="06">Dúvidas</SectionLabel>
          <h2 className={h2}>Antes de <em>começar</em></h2>
        </div>
        <div className="border-t-2 border-night">
          {faq.map(({ q, a }) => (
            <details key={q} className="group border-b-2 border-night py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                {q}<span aria-hidden className="grid size-9 shrink-0 place-items-center border-2 border-night font-pixel group-open:bg-night group-open:text-ink">+</span>
              </summary>
              <p className="mt-3 max-w-xl leading-relaxed text-night/80">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
