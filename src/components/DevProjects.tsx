import { devProjects, type DevProject } from "@/content/dev";
import { useInView, useScramble, useTyped } from "@/lib/motion";
import { SectionHead } from "./ui";

const link = "glass group/l inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-colors hover:border-accent hover:text-accent";

function DevRow({ p, i }: { p: DevProject; i: number }) {
  const [ref, seen] = useInView<HTMLLIElement>(0.3);
  const name = useScramble(p.name, seen, 700);
  const code = `const ${p.slug} = {\n  tipo: "${p.kind}",\n  stack: [${p.stack.map((s) => `"${s}"`).join(", ")}],\n};`;
  const typed = useTyped(code, seen, 2, 14);
  const host = p.url ? new URL(p.url).host : `github.com/dudaclw/${p.repo.split("/").pop()}`;
  return (
    <li ref={ref} className={`reveal ${seen ? "in" : ""} group grid gap-6 border-b border-line py-12 md:grid-cols-[3rem_1fr_minmax(0,34rem)] md:gap-10`}>
      <span className="text-xs text-dim">0x{String(i + 1).padStart(2, "0")}</span>
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-accent">{p.kind}</p>
        <h3 className="display mt-3 text-4xl transition-transform duration-300 group-hover:translate-x-2 md:text-5xl" aria-label={p.name}>
          <span aria-hidden>{name}</span>
        </h3>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-dim">{p.desc}</p>
        {p.note && <p className="mt-3 text-xs text-dim/80">// {p.note}</p>}
        <div className="mt-6 flex flex-wrap gap-2">
          {p.url && <a href={p.url} target="_blank" rel="noopener" className={`${link} border-accent text-accent`}>abrir app <span aria-hidden>↗</span><span className="sr-only">{p.name} (abre em nova aba)</span></a>}
          <a href={p.repo} target="_blank" rel="noopener" className={link}>código <span aria-hidden>↗</span><span className="sr-only">de {p.name} no GitHub (abre em nova aba)</span></a>
        </div>
      </div>

      <div className="glass overflow-hidden rounded-2xl transition-colors group-hover:border-accent/60">
        <p className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2 text-[11px] text-dim">
          <span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-accent" />
          <span className="ml-2 truncate">{host}</span>
        </p>
        {p.cover && (
          <img src={p.cover} alt={`Tela do ${p.name}`} loading="lazy" width={1440} height={900}
            className="aspect-[16/10] w-full object-cover object-top" />
        )}
        <pre aria-hidden className={`whitespace-pre-wrap p-4 text-[12px] leading-relaxed text-dim ${p.cover ? "min-h-[6.5rem] border-t border-white/10" : "min-h-[9rem]"}`}>
          {typed}<span className="caret text-accent">▌</span>
        </pre>
      </div>
    </li>
  );
}

export default function DevProjects() {
  return (
    <section id="dev" className="border-b border-line py-24 md:py-32">
      <SectionHead n="02" tag="dev" title="Projetos de código"
        sub="Aplicações completas: front-end, back-end, banco de dados, testes, deploy e dados. Cada uma com o código aberto no GitHub." />
      <ul className="mx-auto mt-12 max-w-7xl border-t border-line px-5 md:px-8">
        {devProjects.map((p, i) => <DevRow key={p.slug} p={p} i={i} />)}
      </ul>
    </section>
  );
}
