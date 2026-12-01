import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/content/projects";
import ProjectCard, { cols } from "./ProjectCard";
import ProjectFilter, { type Filter } from "./ProjectFilter";
import { SectionLabel, Window, h2 } from "./ui";

export default function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [hover, setHover] = useState<Project | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  // rolou a página sem mexer o mouse: esconde a prévia
  useEffect(() => {
    const hide = () => setHover(null);
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, []);
  const shown = projects.filter((p) => filter === "todos" || p.category === filter);

  return (
    <section id="projetos" className="bg-bone text-night"
      onPointerMove={(e) => preview.current?.style.setProperty("transform", `translate(${e.clientX + 24}px, ${e.clientY - 90}px)`)}>
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionLabel n="01">Projetos</SectionLabel>
        <h2 className={h2}>Alguns <em>projetos</em></h2>
        <p className="mt-5 max-w-lg opacity-70">Um site no ar com cliente e propostas desenvolvidas para restaurantes. Clique para navegar em cada um.</p>
        {/* telas no celular: arrasta com o dedo */}
        <div className="mt-10 flex items-center justify-between font-pixel text-sm opacity-75">
          <span>No celular</span><span className="flex items-center gap-2 md:hidden">Arraste <span aria-hidden className="nudge">→</span></span>
        </div>
        <ul className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-1 pb-6 pr-6 md:mx-0 md:gap-6 md:px-0">
          {projects.map((p) => (
            <li key={p.slug} className="w-[60%] shrink-0 snap-start sm:w-[40%] md:w-auto md:flex-1">
              <a href={p.url} target="_blank" rel="noopener" className="group block">
                <Window title={new URL(p.url).hostname.replace(".vercel.app", "")} frame="border-night shadow-hard transition-transform group-hover:-translate-y-1" bodyClass="bg-bone">
                  <img src={p.mobileCover} alt={`${p.name} no celular`} width={390} height={844} loading="lazy" className="aspect-[390/600] w-full object-cover object-top" />
                  <p className="flex items-baseline justify-between gap-2 border-t-2 border-night px-3 py-2 text-sm">
                    <span className="font-semibold">{p.name}</span>
                    <span className={`px-1 font-pixel text-xs ${p.status === "entregue" ? "bg-accent text-black" : "text-night/70"}`}>{p.status === "entregue" ? "Entregue" : "Proposta"}</span>
                  </p>
                </Window>
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12"><ProjectFilter value={filter} onChange={setFilter} /></div>
        <div className={`mt-12 hidden gap-x-4 border-b-2 border-night pb-3 font-pixel text-sm md:grid ${cols}`}>
          <span>#</span><span>Projeto</span><span>Tipo</span><span>Status</span><span />
        </div>
        <ul className="mt-8 border-t border-night/15 md:mt-0 md:border-t-0">
          {shown.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} onHover={setHover} />)}
        </ul>
        <p className="mt-8 max-w-2xl text-xs leading-relaxed opacity-60">
          Propostas são sites desenvolvidos para apresentação e não são os sites oficiais dos restaurantes. Nomes, marcas e fotos pertencem a eles.
        </p>
      </div>
      {/* prévia que segue o mouse (só em telas com mouse) */}
      <div ref={preview} aria-hidden className="pointer-events-none fixed top-0 left-0 z-30 hidden [@media(hover:hover)]:block">
        <img src={hover?.cover ?? projects[0].cover} alt="" className={`w-72 border-2 border-night shadow-hard ${hover ? "scale-100 opacity-100" : "scale-90 opacity-0"}`} />
      </div>
    </section>
  );
}
