import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { useScrollProgress } from "@/lib/motion";
import { SectionHead, btnGhost } from "./ui";

// no desktop a seção fica presa e os cards andam para o lado conforme o scroll
export default function WebProjects() {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const track = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    const m = () => { const t = track.current; if (t) setShift(Math.max(0, t.scrollWidth - t.clientWidth)); };
    m();
    addEventListener("resize", m);
    return () => removeEventListener("resize", m);
  }, []);
  const n = projects.length;
  const idx = Math.min(n - 1, Math.floor(p * n));

  return (
    <section id="web" ref={ref} className="relative border-b border-line md:h-[380vh]">
      <div className="py-24 md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center md:overflow-hidden md:py-0 md:pt-12">
        <SectionHead n="01" tag="web" title="Sites no ar"
          sub="Sites para salões, lojas e restaurantes: catálogo, cardápio, reserva e agendamento pelo WhatsApp. Projetos no ar e propostas feitas sob medida."
          right={<>{String(idx + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</>} />

        <div ref={track} className="mt-8 flex flex-col gap-10 px-5 md:flex-row md:gap-8 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          style={{ transform: `translateX(${-p * shift}px)` }}>
          {projects.map((pr, i) => (
            <article key={pr.slug} className="glass group shrink-0 overflow-hidden rounded-2xl transition-colors hover:border-accent/60 md:w-[min(58vw,760px,calc((100svh-430px)*1.6))]">
              <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-[11px] text-dim">
                <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="truncate">https://{new URL(pr.url).host}</span>
              </div>
              <a href={pr.url} target="_blank" rel="noopener" className="relative block overflow-hidden" tabIndex={-1}>
                <span className={`glass absolute right-3 top-3 z-10 rounded-full bg-void/60 px-3 py-1.5 text-[11px] ${pr.status === "proposta" ? "text-ink" : "text-accent"}`}>
                  {{ cliente: "● no ar · cliente", "no-ar": "● no ar", proposta: "○ proposta" }[pr.status]}
                </span>
                <img src={pr.cover} alt={pr.coverAlt} loading="lazy" width={1440} height={900}
                  className="aspect-[16/10] w-full object-cover object-top grayscale-[35%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
              </a>
              <div className="border-t border-white/10 p-4 md:p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="display truncate text-3xl">{pr.name}</h3>
                  <a href={pr.url} target="_blank" rel="noopener" className={`${btnGhost} shrink-0 !px-3 !py-1.5`}>
                    abrir <span aria-hidden>↗</span><span className="sr-only">: {pr.name} (abre em nova aba)</span>
                  </a>
                </div>
                <p className="mt-2 truncate text-xs text-dim">{pr.shortLine}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {pr.highlights.map((h) => <li key={h} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-dim">{h}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div aria-hidden className="mx-auto mt-10 hidden w-full max-w-7xl px-8 md:block">
          <div className="h-px bg-line"><div className="h-px origin-left bg-accent" style={{ transform: `scaleX(${p})` }} /></div>
        </div>
      </div>
    </section>
  );
}
