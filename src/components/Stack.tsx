import { useEffect, useState } from "react";
import { projects } from "@/content/projects";
import { devProjects } from "@/content/dev";
import { useInView } from "@/lib/motion";

const a = ["React", "TypeScript", "Next.js", "Vite", "Tailwind", "Java", "Spring Boot", "PostgreSQL"];
const b = ["Supabase", "Docker", "Vitest", "Playwright", "GitHub Actions", "Vercel", "Python", "pandas"];

// só números reais, tirados dos projetos
const proof: [number, string][] = [
  [projects.length, "sites publicados, para cliente e como proposta"],
  [devProjects.length, "aplicações com código aberto no GitHub"],
  [134, "testes automatizados em um único projeto"],
  [0, "templates prontos: tudo é escrito do zero"],
];

function Count({ to, on }: { to: number; on: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on || matchMedia("(prefers-reduced-motion: reduce)").matches) { if (on) setN(to); return; }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1200); setN(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return <>{String(n).padStart(2, "0")}</>;
}

function Row({ items, rev }: { items: string[]; rev?: boolean }) {
  return (
    <div className="overflow-hidden">
      <div className={`marquee flex w-max ${rev ? "rev" : ""}`}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="display flex items-center gap-8 px-4 text-5xl text-ink/90 md:text-7xl">
            {t}<span className="text-accent">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Stack() {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);
  return (
    <section aria-label="Diferenciais e tecnologias" className="overflow-hidden border-b border-line py-20">
      <div ref={ref} className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="max-w-3xl text-lg leading-relaxed md:text-2xl">
          Sou <span className="text-accent">engenheira de software full-stack</span>. Isso quer dizer que o mesmo cuidado vai da tela ao servidor: interface, regras de negócio, banco de dados, testes e deploy.
        </p>
        <dl className="mt-12 grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {proof.map(([n, l]) => (
            <div key={l} className="flex flex-col-reverse border-b border-line py-6 pr-4 lg:border-b-0">
              <dt className="mt-2 max-w-[14rem] text-xs leading-snug text-dim">{l}</dt>
              <dd className="display text-7xl tabular-nums text-ink md:text-8xl"><Count to={n} on={seen} /></dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="sr-only">Tecnologias: {[...a, ...b].join(", ")}</p>
      <div aria-hidden className="mt-16 flex flex-col gap-4">
        <Row items={a} />
        <div className="[&_.display]:text-transparent [&_.display]:[-webkit-text-stroke:1px_var(--color-dim)]"><Row items={b} rev /></div>
      </div>
    </section>
  );
}
