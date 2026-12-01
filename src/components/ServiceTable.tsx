import { services } from "@/content/services";
import { Arrow, SectionLabel, WaLink, Window, h2, pillLight } from "./ui";

export default function ServiceTable() {
  return (
    <section id="servicos" className="bg-night text-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionLabel n="02">Serviços</SectionLabel>
        <h2 className={h2}>O que eu <em>faço</em></h2>
        <p className="mt-5 max-w-lg leading-relaxed text-ink/70">Escolha o ponto de partida. Todo site sai com domínio configurado, versão para celular e botão de WhatsApp.</p>

        {/* uma linha por serviço: número, nome grande, descrição e etiquetas */}
        <ol className="mt-14 border-t-2 border-ink">
          {services.map((s, i) => (
            <li key={s.name} className="grid gap-x-8 gap-y-3 border-b-2 border-ink/30 py-8 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.1fr)] md:py-10">
              <span className="font-pixel text-sm text-ink/60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-3xl md:text-5xl">{s.name}</h3>
              <div>
                <p className="leading-relaxed text-ink/75">{s.includes}</p>
                <p className="mt-2 text-sm text-ink/70">{s.who}</p>
                <span className="mt-4 inline-block border-2 border-ink bg-accent px-2 py-0.5 font-pixel text-sm text-black">{s.price}</span>
              </div>
            </li>
          ))}
        </ol>

        <Window title="para-negocios-locais.txt" className="mt-16 md:mt-20" frame="border-ink shadow-[5px_5px_0_var(--color-accent)]" bodyClass="bg-coal p-6 sm:p-8 md:p-14">
          <h3 className="display max-w-3xl text-5xl md:text-7xl">Um site que recebe <em>clientes</em></h3>
          <div className="mt-6 flex flex-col gap-8 md:mt-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl leading-relaxed text-ink/80">
              Serviços e preços sempre atualizados, horário de funcionamento visível e pedidos, reservas ou agendamentos chegando organizados no seu WhatsApp.
            </p>
            <WaLink origin="bloco-destaque" message="Olá! Gostaria de um site para o meu negócio." className={`${pillLight} shrink-0 justify-between`}>Quero um site assim<Arrow dark /></WaLink>
          </div>
        </Window>
      </div>
    </section>
  );
}
