import { site } from "@/content/site";
import { Arrow, SectionLabel, h2, pillSolid } from "./ui";

const steps = [
  ["Conversa", "Você me conta sobre o negócio, o público e o que precisa."],
  ["Proposta", "Envio escopo, prazo e valor fechados."],
  ["Design e desenvolvimento", "Monto o site e mostro uma prévia para você navegar."],
  ["Ajustes", "Você pede as mudanças e eu faço até ficar aprovado."],
  ["No ar e suporte", `Publico no seu domínio, te mostro como funciona e fico disponível por ${site.supportDays} dias para ajustes.`],
];

export default function ProcessSteps() {
  return (
    <section id="processo" className="border-t-2 border-night bg-bone text-night">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionLabel n="04">Como funciona</SectionLabel>
        <h2 className={h2}>Do primeiro contato<br className="hidden md:block" /> ao site <em>no ar</em></h2>
        <ol className="mt-14 grid gap-0.5 border-2 border-night bg-night shadow-hard sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-bone p-6 md:p-8">
              <span className="display text-8xl text-accent [-webkit-text-stroke:2px_var(--color-night)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-night/80">{d}</p>
            </li>
          ))}
          <li className="hidden flex-col justify-end bg-stone p-6 sm:flex md:p-8">
            <p className="text-xl font-semibold tracking-tight">Pronto para começar?</p>
            <a href="#contato" className={`${pillSolid} mt-5 self-start`}>Pedir orçamento<Arrow /></a>
          </li>
        </ol>
        <p className="mt-10 font-pixel text-sm text-night/75">Prazo médio: {site.deliveryDays} dias úteis a partir do envio do material.</p>
      </div>
    </section>
  );
}
