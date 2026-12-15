import { site } from "@/content/site";
import { Reveal, SectionHead, WaLink } from "./ui";

// "há 3 horas", "há 2 dias"
function ago(iso: string) {
  const s = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });
  for (const [u, n] of [["day", 86400], ["hour", 3600], ["minute", 60]] as const)
    if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u);
  return "agora";
}

export default function Contact() {
  const links = [
    ["email", `mailto:${site.email}`, site.email],
    ["github", site.github, "github.com/dudaclw"],
    ["linkedin", site.linkedin, "linkedin"],
  ].filter(([, h]) => h);

  return (
    <section id="contato" className="py-24 md:py-32">
      <SectionHead n="04" tag="contato" title="Vamos construir?" sub="Tem um negócio que precisa de site, ou uma ideia que precisa virar sistema? Me chama." />
      <div className="mx-auto mt-12 max-w-7xl px-5 md:px-8">
        <Reveal>
          <WaLink origin="contato" message={`Olá, ${site.firstName}! Vi seu portfólio e quero conversar sobre um projeto.`}
            className="group flex items-center justify-between gap-6 glass rounded-3xl !border-accent/50 p-6 transition-all duration-300 hover:!border-accent hover:bg-accent/15 hover:shadow-[inset_0_1px_0_rgb(255_255_255/.3),0_0_70px_-14px_rgb(139_92_246/.75)] md:p-10">
            <span>
              <span className="block text-xs text-dim transition-colors group-hover:text-accent">$ ./contato --whatsapp</span>
              <span className="display mt-3 block text-4xl md:text-6xl">Falar no WhatsApp</span>
            </span>
            <span aria-hidden className="text-4xl text-accent transition-transform duration-300 group-hover:translate-x-2 md:text-6xl">→</span>
          </WaLink>
        </Reveal>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map(([l, h, t], i) => (
            <li key={l}>
              <Reveal delay={i * 80}>
                <a href={h} target={h.startsWith("mailto") ? undefined : "_blank"} rel="noopener"
                  className="glass flex items-center justify-between gap-3 rounded-2xl px-5 py-5 text-sm transition-colors hover:border-accent/60 hover:text-accent">
                  <span><span className="block text-[11px] text-dim">// {l}</span>{t}</span><span aria-hidden>↗</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <footer className="mx-auto mt-24 flex max-w-7xl flex-wrap justify-between gap-2 px-5 text-[11px] text-dim md:px-8">
        <span>© {new Date().getFullYear()} {site.name} · {site.city}</span>
        <span className="tabular-nums">
          {__BUILD__.sha && <>build <a href={`${site.github}/portfolio-site/commit/${__BUILD__.sha}`} target="_blank" rel="noopener" className="text-accent hover:underline">{__BUILD__.sha.slice(0, 7)}</a> · </>}
          deploy {ago(__BUILD__.at)} · react + vite<span className="caret text-accent">_</span>
        </span>
      </footer>
    </section>
  );
}
