import { useScrollProgress } from "@/lib/motion";
import { SectionHead } from "./ui";

// [comando, título, o que acontece, o que o cliente recebe, status]
const steps = [
  ["diagnostico", "Diagnóstico", "Antes de abrir o editor, entendo o negócio: quem é o cliente, como ele chega até você e o que hoje trava as vendas ou o atendimento.",
    ["Escopo por escrito", "Prazo e valor definidos antes de começar"], "ok"],
  ["arquitetura", "Arquitetura e design", "Defino páginas, conteúdo e o caminho até o contato. O layout nasce no celular, onde a maioria dos clientes vai ver, e segue a identidade da marca.",
    ["Estrutura das páginas aprovada", "Visual alinhado com você antes do código"], "ok"],
  ["build", "Desenvolvimento", "Código escrito do zero em React e TypeScript, sem template nem construtor de sites. Se o projeto pede, faço também back-end, banco de dados e login.",
    ["Prévia online para acompanhar", "Funcionalidades sob medida"], "ok"],
  ["qualidade", "Qualidade", "Testes automatizados nas regras que importam, carregamento rápido, acessibilidade e configuração para aparecer nas buscas locais do Google.",
    ["Site rápido no celular", "Pronto para o Google Search Console"], "passed"],
  ["deploy", "Entrega e suporte", "Publico com domínio próprio e deploy automático. O código fica com você, e eu sigo por perto depois da entrega.",
    ["Site no ar", "Acesso ao código", "30 dias de suporte"], "live"],
] as const;

export default function Process() {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const cur = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
  const width = 20;
  const fill = Math.round(p * width);
  const [, title, what, gets] = steps[cur];

  return (
    <section id="processo" ref={ref} className="relative h-[340vh] border-b border-line">
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-12">
        <SectionHead n="03" tag="processo" title="Como eu trabalho"
          sub="Um processo de engenharia, não um tema pronto com o seu logo. Role para rodar o build." />

        <div className="mx-auto mt-8 grid w-full max-w-7xl gap-4 px-5 md:mt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-6 md:px-8">
          {/* log do build */}
          <div className="glass overflow-hidden rounded-2xl">
            <p className="border-b border-white/10 px-4 py-2 text-[11px] text-dim">$ npm run projeto</p>
            <ol className="space-y-2 p-4 text-[12px] md:space-y-3 md:text-[13px]">
              {steps.map(([cmd, , , , st], i) => (
                <li key={cmd} className={`flex gap-3 transition-all duration-300 ${i <= cur ? "opacity-100" : "opacity-25"}`}>
                  <span className="text-dim">[{String(i + 1).padStart(2, "0")}]</span>
                  <span className={i === cur ? "text-accent" : "text-ink"}>{i === cur ? "▸ " : ""}{cmd}</span>
                  <span className="ml-auto text-accent">{i < cur || (i === cur && p > 0.97) ? st : i === cur ? "…" : ""}</span>
                </li>
              ))}
            </ol>
            <p aria-hidden className="border-t border-white/10 px-4 py-3 text-[12px] tabular-nums">
              <span className="text-accent">{"█".repeat(fill)}</span><span className="text-line">{"░".repeat(width - fill)}</span>
              <span className="ml-2 text-dim">{Math.round(p * 100)}%</span>
            </p>
          </div>

          {/* etapa atual em detalhe */}
          <div key={cur} className="@container reveal in glass rounded-2xl !border-accent/50 p-5 md:p-7" aria-live="polite">
            <p className="text-[11px] text-dim">etapa {String(cur + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</p>
            <h3 className="display mt-2 text-[clamp(1.5rem,9cqi,3rem)]">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-dim">{what}</p>
            <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-accent">você recebe</p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {gets.map((g) => <li key={g} className="flex gap-2"><span className="text-accent">✓</span>{g}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
