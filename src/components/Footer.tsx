import { site } from "@/content/site";
import Logo from "./Logo";
import { WaLink } from "./ui";

export default function Footer() {
  const social = [["Instagram", site.instagram], ["GitHub", site.github]].filter(([, h]) => h);
  return (
    <footer className="border-t-2 border-night bg-night text-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 pb-28 md:flex-row md:items-center md:justify-between md:px-8 md:pb-12">
        <div>
          <p className="mb-6 font-pixel text-lg">Obrigada pela visita!<span aria-hidden className="caret">_</span></p>
          <Logo />
          <p className="mt-5 font-mono text-[11px] text-ink/70">{site.name}, web design e desenvolvimento, {site.city}</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-3 font-pixel text-sm text-ink/80">
          <li><WaLink origin="rodape" message={`Olá, ${site.firstName}! Vim pelo seu site.`} className="hover:bg-ink hover:text-night">WhatsApp</WaLink></li>
          <li><a href={`mailto:${site.email}`} className="hover:bg-ink hover:text-night">E-mail</a></li>
          {social.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noopener" className="hover:bg-ink hover:text-night">{l}</a></li>)}
          <li><a href="#inicio" className="hover:bg-ink hover:text-night">Voltar ao topo ↑</a></li>
          <li className="text-ink/60">© 2026</li>
        </ul>
      </div>
    </footer>
  );
}
