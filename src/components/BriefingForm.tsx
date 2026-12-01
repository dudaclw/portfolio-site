import { useState } from "react";
import { site } from "@/content/site";
import { buildBriefing } from "@/lib/briefing";
import { trackWhatsApp, waLink } from "@/lib/whatsapp";
import { Arrow, SectionLabel, WaLink, Window, h2, pillSolid } from "./ui";

const tipos = ["Restaurante", "Salão/estética", "Loja", "Serviços", "Outro"];
const temSite = ["Sim", "Não", "Tenho mas quero refazer"];
const itens = ["Landing page", "Site completo", "Cardápio digital", "Agendamento/reservas", "Outro"];
const required = { nome: "Conte seu nome.", negocio: "Qual é o nome do negócio?", tipo: "Escolha o tipo de negócio." };
type Field = keyof typeof required;

const lbl = "block font-pixel text-sm text-night/80";
const input = "mt-2 block w-full border-2 border-night bg-white/70 px-3 py-2 font-sans text-base text-night shadow-[inset_2px_2px_0_var(--color-stone)] outline-none focus:border-accent aria-invalid:border-accent";

export default function BriefingForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const errs = Object.fromEntries(Object.entries(required).filter(([k]) => !get(k).trim()));
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    const msg = buildBriefing(site.firstName, { nome: get("nome"), negocio: get("negocio"), tipo: get("tipo"), temSite: get("temSite"), itens: f.getAll("itens").map(String), obs: get("obs") });
    trackWhatsApp("form");
    window.open(waLink(msg), "_blank", "noopener");
  }

  const err = (k: Field) => errors[k] && <p id={`${k}-erro`} className="mt-1.5 font-sans text-sm font-semibold text-[#c2410c]">{errors[k]}</p>;
  const a11y = (k: Field) => ({ "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${k}-erro` : undefined });

  return (
    <section id="contato" className="border-t-2 border-night bg-stone text-night">
      <div className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
        <div className="text-center">
          <div className="flex justify-center"><SectionLabel n="07">Contato</SectionLabel></div>
          <h2 className={h2}>Vamos tirar seu site do <em>papel</em>?</h2>
          <WaLink origin="contato" message={`Olá, ${site.firstName}! Quero conversar sobre um site.`} className={`${pillSolid} mt-10`}>Chamar no WhatsApp<Arrow /></WaLink>
          <p className="mt-6 text-sm text-night/75">Prefere e-mail? <a href={`mailto:${site.email}`} className="font-semibold underline decoration-accent decoration-2 underline-offset-4">{site.email}</a></p>
        </div>
        <Window title="briefing.txt" className="mx-auto mt-16 max-w-3xl text-left" bodyClass="bg-bone text-night">
        <form noValidate onSubmit={onSubmit} className="grid gap-x-8 gap-y-7 p-6 md:grid-cols-2 md:p-10">
          <div className="flex flex-col justify-between gap-2 md:col-span-2 md:flex-row md:items-end">
            <h3 className="display text-5xl">Briefing rápido</h3>
            <p className="font-pixel text-sm text-night/70">Leva 30 segundos</p>
          </div>
          <div className="border-t-2 border-night pt-5 md:col-span-2">
            <p className="text-sm text-night/80">Responda rápido as perguntas abaixo e a mensagem chega pronta no meu WhatsApp.</p>
          </div>
          <label className={lbl}>Seu nome
            <input name="nome" autoComplete="name" required className={input} {...a11y("nome")} />{err("nome")}
          </label>
          <label className={lbl}>Nome do negócio
            <input name="negocio" autoComplete="organization" required className={input} {...a11y("negocio")} />{err("negocio")}
          </label>
          <label className={lbl}>Tipo de negócio
            <select name="tipo" required defaultValue="" className={input} {...a11y("tipo")}>
              <option value="" disabled>Escolha</option>
              {tipos.map((t) => <option key={t}>{t}</option>)}
            </select>{err("tipo")}
          </label>
          <label className={lbl}>Já tem site?
            <select name="temSite" defaultValue="" className={input}>
              <option value="">Escolha</option>
              {temSite.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <fieldset className="md:col-span-2">
            <legend className={lbl}>O que precisa?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {itens.map((i) => (
                <label key={i} className="group flex cursor-pointer items-center gap-2 border-2 border-night px-3 py-1 font-sans text-sm text-night has-checked:bg-night has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-dashed has-focus-visible:outline-accent">
                  <input type="checkbox" name="itens" value={i} className="sr-only" /><span aria-hidden className="size-2.5 shrink-0 border-2 border-current group-has-checked:bg-accent" />{i}
                </label>
              ))}
            </div>
          </fieldset>
          <label className={`${lbl} md:col-span-2`}>Observações (opcional)
            <textarea name="obs" rows={3} className={input} />
          </label>
          <div className="border-t-2 border-night pt-6 md:col-span-2">
            <button type="submit" className={pillSolid}>Enviar pelo WhatsApp<Arrow /></button>
          </div>
        </form>
        </Window>
      </div>
    </section>
  );
}
