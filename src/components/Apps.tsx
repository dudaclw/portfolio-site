import { useState } from "react";
import { site } from "@/content/site";
import { parseMarkdown, type Inline } from "@/lib/miniMarkdown";
import { Arrow, SectionLabel, Window, h2, pillDark } from "./ui";

const initial = `# Ideias da semana
Escreva aqui e veja o **Markdown** virar texto *formatado*.
- notas com tags e fixadas
- busca instantânea
> Experimente: apague tudo e escreva o seu.`;

const stack = ["React 19", "TypeScript", "Tiptap", "Spring Boot", "Java 21", "Login com Google"];
const features = [
  ["Editor", "Markdown com formatação na hora, tags e notas fixadas."],
  ["Back-end próprio", "API em Spring Boot com banco de dados e autenticação."],
  ["Busca", "Encontra qualquer nota pelo título ou conteúdo, com atalho Cmd/Ctrl + K."],
];

const more = [
  ["GlicoBuddy", "Controle de glicemia, cálculo de insulina e relatório em PDF para pessoas com diabetes.", "React · Supabase · Recharts", "glico-buddy"],
  ["Gestão ágil", "Backlog, sprints, capacidade da equipe, burndown e velocity. Roda offline, com testes de ponta a ponta.", "Next.js · Vitest · Playwright", "portfolio-tool"],
  ["Retrô 128", "Loja usada para simular incidentes: painel de logs, deploy automático e rollback por versão.", "JavaScript · GitHub Actions", "retro128-loja"],
  ["Streaming em dados", "Mineração dos catálogos de Netflix, Disney+ e Prime Video para prever o sucesso de um título.", "Python · pandas", "streaming-success-datamining"],
];

function Inl({ v }: { v: Inline[] }) {
  return v.map((s, i) =>
    s.t === "b" ? <strong key={i}>{s.v}</strong> : s.t === "i" ? <em key={i}>{s.v}</em> :
    s.t === "code" ? <code key={i} className="bg-stone px-1 font-mono text-[0.85em]">{s.v}</code> : <span key={i}>{s.v}</span>);
}

export default function Apps() {
  const [md, setMd] = useState(initial);
  const blocks = parseMarkdown(md);
  return (
    <section id="aplicacoes" className="overflow-hidden border-t-2 border-night bg-stone text-night">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionLabel n="03">Além de sites</SectionLabel>
        <h2 className={h2}>Também faço <em>aplicações</em></h2>
        <p className="mt-5 max-w-xl leading-relaxed text-night/70">
          Quando o negócio precisa de mais que um site, eu construo o sistema inteiro: tela, servidor, banco de dados e login. O Scriptum é um exemplo.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* demo: janela do app com editor e prévia lado a lado */}
          <div className="relative">
            <Window title="scriptum — ideias-da-semana.md" bodyClass="bg-bone text-night">
              <div className="grid md:grid-cols-2">
                <label className="block border-b-2 border-night md:border-r-2 md:border-b-0">
                  <span className="sr-only">Escreva em Markdown</span>
                  <textarea value={md} onChange={(e) => setMd(e.target.value)} spellCheck={false}
                    className="block h-56 w-full resize-none bg-transparent p-5 font-mono text-[13px] leading-relaxed text-night outline-none focus:bg-white/40 md:h-80" />
                </label>
                <div aria-live="polite" className="h-56 overflow-auto p-5 text-[15px] leading-relaxed md:h-80">
                  {blocks.map((b, i) =>
                    b.t === "h1" ? <h3 key={i} className="display mb-3 text-4xl"><Inl v={b.v} /></h3> :
                    b.t === "h2" ? <h4 key={i} className="display mt-3 mb-2 text-2xl"><Inl v={b.v} /></h4> :
                    b.t === "li" ? <p key={i} className="flex gap-2 pl-1"><span aria-hidden className="text-accent">■</span><span><Inl v={b.v} /></span></p> :
                    b.t === "quote" ? <blockquote key={i} className="my-3 border-l-4 border-accent pl-3 text-night/75"><Inl v={b.v} /></blockquote> :
                    <p key={i} className="mb-2"><Inl v={b.v} /></p>)}
                </div>
              </div>
            </Window>
            <p className="mt-4 font-pixel text-sm text-night/70">Demonstração: digite à esquerda</p>
          </div>

          <div>
            <h3 className="display text-6xl">Scriptum</h3>
            <p className="mt-2 text-night/70">Editor de notas em Markdown, com login e back-end próprio, construído do zero.</p>
            <dl className="mt-8 border-t-2 border-night">
              {features.map(([t, d]) => (
                <div key={t} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b-2 border-night/25 py-4 text-sm">
                  <dt className="font-pixel text-sm text-night/70">{t}</dt>
                  <dd className="leading-relaxed">{d}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {stack.map((s) => <li key={s} className="border-2 border-night bg-bone px-2 py-0.5 font-pixel text-xs">{s}</li>)}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-night/70">
              Projeto acadêmico apresentado em grupo; desenvolvi sozinha toda a aplicação: front-end, back-end e autenticação.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {site.scriptumUrl && <a href={site.scriptumUrl} target="_blank" rel="noopener" className={pillDark}>Abrir o Scriptum<Arrow dir="↗" /></a>}
              <a href={site.scriptumRepo} target="_blank" rel="noopener" className={pillDark}>Ver o código<Arrow dir="↗" /></a>
            </div>
          </div>
        </div>

        <h3 className="mt-24 font-pixel text-sm text-night/75">Outros projetos</h3>
        <ul className="mt-4 border-t-2 border-night">
          {more.map(([name, desc, tech, repo]) => (
            <li key={repo} className="border-b-2 border-night">
              <a href={`${site.github}/${repo}`} target="_blank" rel="noopener"
                className="group grid gap-x-6 gap-y-1 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)_2.5rem] md:items-center">
                <span className="display text-4xl group-hover:underline group-hover:decoration-accent group-hover:decoration-4">{name}</span>
                <span className="text-sm leading-relaxed text-night/80">{desc}</span>
                <span className="font-pixel text-xs text-night/75">{tech}</span>
                <span aria-hidden className="hidden size-9 place-items-center border-2 border-night group-hover:bg-accent md:grid">↗</span>
                <span className="sr-only">Ver o código de {name} (abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
