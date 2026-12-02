import { site } from "@/content/site";
import { Reveal, SectionHead, WaLink } from "./ui";

export default function Contact() {
  const links = [
    ["email", `mailto:${site.email}`, site.email],
    ["github", site.github, "github.com/dudaclw"],
    ["instagram", site.instagram, "@duarda12th"],
    ["linkedin", site.linkedin, "linkedin"],
  ].filter(([, h]) => h);

  return (
    <section id="contato" className="grid-bg py-24 md:py-32">
      <SectionHead n="04" tag="contato" title="Vamos construir?" sub="Tem um negócio que precisa de site, ou uma ideia que precisa virar sistema? Me chama." />
      <div className="mx-auto mt-12 max-w-7xl px-5 md:px-8">
        <Reveal>
          <WaLink origin="contato" message={`Olá, ${site.firstName}! Vi seu portfólio e quero conversar sobre um projeto.`}
            className="group flex items-center justify-between gap-6 border border-accent bg-void/60 p-6 transition-colors hover:bg-accent hover:text-black md:p-10">
            <span>
              <span className="block text-xs text-dim group-hover:text-black/70">$ ./contato --whatsapp</span>
              <span className="display mt-3 block text-4xl md:text-7xl">Falar no WhatsApp</span>
            </span>
            <span aria-hidden className="text-4xl transition-transform group-hover:translate-x-2 md:text-6xl">→</span>
          </WaLink>
        </Reveal>
        <ul className="mt-6 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {links.map(([l, h, t], i) => (
            <li key={l}>
              <Reveal delay={i * 80}>
                <a href={h} target={h.startsWith("mailto") ? undefined : "_blank"} rel="noopener"
                  className="flex items-center justify-between gap-3 border-b border-line py-5 text-sm transition-colors hover:text-accent sm:px-4">
                  <span><span className="block text-[11px] text-dim">// {l}</span>{t}</span><span aria-hidden>↗</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <footer className="mx-auto mt-24 flex max-w-7xl flex-wrap justify-between gap-2 px-5 text-[11px] text-dim md:px-8">
        <span>© {new Date().getFullYear()} {site.name} · {site.city}</span>
        <span>feito do zero com react + vite<span className="caret text-accent">_</span></span>
      </footer>
    </section>
  );
}
