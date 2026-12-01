import { site } from "@/content/site";
import { Arrow, WaLink, pillDark, pillSolid } from "./ui";

export default function Hero() {
  return (
    <section id="inicio" className="overflow-hidden bg-bone text-night">
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-16 md:px-8 md:pt-28 md:pb-24">
        {/* cabeçalho de pôster: metadados pequenos e uma barra grossa */}
        <div className="grid grid-cols-2 gap-4 font-mono text-[11px] leading-snug md:grid-cols-3">
          <p><strong className="font-semibold">{site.name}</strong><br />Engenheira de software</p>
          <p className="hidden md:block">Sites e aplicações<br />feitos do zero</p>
          <p className="text-right">{site.city}<br />24°57′S 53°27′W</p>
        </div>
        <div aria-hidden className="mt-4 h-3 w-2/3 bg-night md:w-1/2" />

        <h1 className="display mt-6 text-[3.6rem] sm:text-8xl lg:text-[9.5rem]">
          Sites que <em>trabalham</em> pelo seu negócio.
        </h1>

        <div className="mt-12 grid gap-8 border-t-2 border-night pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-xl text-lg leading-relaxed">
            Sites sob medida para restaurantes, salões e negócios locais, com cardápio, agendamento e contato direto pelo WhatsApp.
          </p>
          <div className="flex flex-wrap gap-4">
            <WaLink origin="hero" message={`Olá, ${site.firstName}! Quero conversar sobre um site.`} className={pillSolid}>Pedir orçamento<Arrow /></WaLink>
            <a href="#projetos" className={pillDark}>Ver projetos<Arrow dir="↓" /></a>
          </div>
        </div>
      </div>

      <div className="border-y-2 border-night bg-stone">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-5 py-4 font-pixel text-sm md:px-8">
          {["Abre rápido no celular", "Aparece no Google", "Contato direto pelo WhatsApp"].map((t) => (
            <li key={t} className="flex items-center gap-2"><span aria-hidden className="grid size-4 place-items-center border-2 border-night bg-accent text-[10px] leading-none text-black">✓</span>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
