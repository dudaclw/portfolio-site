import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { SectionLabel, h2 } from "./ui";

export default function About() {
  const links = [["GitHub", site.github], ["LinkedIn", site.linkedin], ["Instagram", site.instagram]].filter(([, h]) => h);
  // só números reais; nada de "+800"
  const stats = [[String(projects.length), "sites feitos do zero"], ["0", "templates prontos"], ["1", "pessoa do briefing ao ar"], [String(site.supportDays), "dias de suporte após a entrega"]];
  return (
    <section id="sobre" className="bg-night text-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionLabel n="05">Sobre</SectionLabel>
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <h2 className={h2}>Prazer, eu sou a <span className="whitespace-nowrap"><em>{site.firstName}</em>.</span></h2>
          <div>
            <p className="text-xl leading-relaxed">
              Sou engenheira de software e faço sites para negócios locais. Isso significa que seu site não é um modelo pronto: ele é construído do zero, carrega rápido e pode ganhar funcionalidades que um construtor de sites não oferece.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {links.map(([label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noopener" className="inline-block press border-2 border-ink px-3 py-1 font-pixel text-sm shadow-[3px_3px_0_var(--color-accent)] hover:bg-ink hover:text-night">{label} ↗</a></li>
              ))}
            </ul>
          </div>
        </div>
        <dl className="mt-20 grid grid-cols-2 border-t-[12px] border-ink md:grid-cols-4">
          {stats.map(([n, l]) => (
            <div key={l} className="flex flex-col-reverse border-b-2 border-ink/30 py-8 pr-4 md:border-b-0">
              <dt className="mt-3 min-h-[2.8em] max-w-[12rem] font-mono text-[11px] leading-snug text-ink/75">{l}</dt>
              <dd className="font-display text-8xl leading-none font-black tracking-[-0.05em] md:text-[10rem]">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
