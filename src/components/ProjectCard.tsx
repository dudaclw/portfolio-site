import type { Project } from "@/content/projects";
import { Arrow, pillSolid } from "./ui";

const tipo = { salao: "Salão", restaurante: "Restaurante", outro: "Outro" };
// mesmas colunas no cabeçalho, na linha e no conteúdo aberto: tudo alinha
export const cols = "md:grid-cols-[3rem_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.3fr)_2.5rem]";

export default function ProjectCard({ p, i, onHover }: { p: Project; i: number; onHover: (p: Project | null) => void }) {
  const delivered = p.status === "entregue";
  const status = delivered ? "Projeto entregue" : "Proposta (não contratada)";
  return (
    <li className="border-b-2 border-night">
      <details className="group">
        <summary onMouseEnter={() => onHover(p)} onMouseLeave={() => onHover(null)}
          className={`grid cursor-pointer list-none grid-cols-[2rem_minmax(0,1fr)_2.5rem] items-center gap-x-4 py-5 md:py-7 ${cols}`}>
          <span className="font-pixel text-sm opacity-60">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className="display block text-[2.2rem] group-hover:underline group-hover:decoration-accent group-hover:decoration-4 md:text-6xl">{p.name}</span>
            <span className="mt-1.5 block font-pixel text-xs opacity-70 md:hidden">{tipo[p.category]} · {delivered ? "Entregue" : "Proposta"}</span>
          </span>
          <span className="hidden text-sm md:block">{tipo[p.category]}</span>
          <span className="hidden items-center gap-2 text-sm md:flex">
            <span aria-hidden className={`size-2 shrink-0 ${delivered ? "bg-accent" : "bg-night/30"}`} />{status}
          </span>
          <span aria-hidden className="grid size-9 place-items-center border-2 border-night font-pixel group-open:bg-night group-open:text-ink">+</span>
        </summary>
        <div className={`grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-6 pb-10 ${cols}`}>
          <img src={p.cover} alt={p.coverAlt} width={1200} height={750} loading="lazy" decoding="async"
            className="col-start-2 w-full border-2 border-night shadow-hard" />
          <div className="col-start-2 md:col-span-3 md:col-start-3">
            <p className="text-lg leading-snug">{p.shortLine}</p>
            <div className="mt-4 space-y-3 text-sm leading-relaxed opacity-75">
              {p.context && <p><strong className="font-semibold">Contexto.</strong> {p.context}</p>}
              <p><strong className="font-semibold">Solução.</strong> {p.solution}</p>
            </div>
            {p.testimonial && <blockquote className="mt-5 border-l-4 border-accent pl-4">“{p.testimonial.text}” <span className="opacity-60">— {p.testimonial.author}</span></blockquote>}
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.highlights.map((h) => <li key={h} className="border-2 border-night bg-stone px-2 py-0.5 font-pixel text-xs">{h}</li>)}
            </ul>
            <a href={p.url} target="_blank" rel="noopener" className={`${pillSolid} mt-6`}>
              {delivered ? "Ver o site" : "Ver a proposta"}<Arrow dir="↗" /><span className="sr-only"> {p.name} (abre em nova aba)</span>
            </a>
          </div>
        </div>
      </details>
    </li>
  );
}
