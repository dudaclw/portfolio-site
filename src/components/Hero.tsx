import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { useScramble, useTyped } from "@/lib/motion";
import { WaLink, btnGhost, btnSolid } from "./ui";

const script = `$ whoami
eduarda kacprzak — engenheira de software
$ pwd
brasil
$ ls projetos/
web/  dev/
$ status
● disponível para novos projetos`;

export default function Hero() {
  const box = useRef<HTMLElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const first = useScramble("Eduarda", true, 1100);
  const last = useScramble("Kacprzak", true, 1500);
  const typed = useTyped(script, true, 1, 28);

  // título sobe e some conforme a pessoa rola
  useEffect(() => {
    const on = () => box.current?.style.setProperty("--s", String(Math.min(1, scrollY / innerHeight)));
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const move = (e: React.PointerEvent) => {
    const el = box.current!;
    const r = el.getBoundingClientRect();
    const x = Math.round(e.clientX - r.left), y = Math.round(e.clientY - r.top);
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (readout.current) readout.current.textContent = `x:${String(x).padStart(4, "0")} y:${String(y).padStart(4, "0")}`;
  };

  return (
    <section id="top" ref={box} onPointerMove={move} className="grid-bg relative flex min-h-svh flex-col justify-center overflow-hidden border-b border-line pt-12">
      {/* mira que segue o cursor */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute inset-y-0 w-px bg-accent/40" style={{ left: "var(--mx, -10px)" }} />
        <div className="absolute inset-x-0 h-px bg-accent/40" style={{ top: "var(--my, -10px)" }} />
        <span ref={readout} className="absolute bg-void px-1 text-[10px] text-accent" style={{ left: "calc(var(--mx, -999px) + 10px)", top: "calc(var(--my, -999px) + 10px)" }} />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-end"
        style={{ transform: "translateY(calc(var(--s, 0) * 140px))", opacity: "calc(1 - var(--s, 0) * 1.2)" }}>
        <div>
          <p className="text-xs text-dim"><span className="text-accent">&gt;</span> portfólio — v2.0 — {new Date().getFullYear()}</p>
          <h1 className="display mt-6 text-[17vw] lg:text-[10.5rem]" aria-label={site.name}>
            <span aria-hidden className="block">{first}</span>
            <span aria-hidden className="block text-accent">{last}</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-dim">
            Engenheira de software full-stack. Crio sites, sistemas e produtos digitais do zero para empresas, marcas e ideias que precisam sair do papel: da interface ao back-end, com testes e deploy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#web" className={btnSolid}>ver projetos <span aria-hidden className="transition-transform group-hover:translate-y-0.5">↓</span></a>
            <WaLink origin="hero" message={`Olá, ${site.firstName}! Vi seu portfólio.`} className={btnGhost}>whatsapp <span aria-hidden>↗</span></WaLink>
          </div>
        </div>

        <div className="glass overflow-hidden rounded-2xl text-[13px]">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2 text-[11px] text-dim">
            <span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-accent" />
            <span className="ml-2">zsh — dudaclw</span>
          </div>
          <pre className="min-h-[13.5rem] whitespace-pre-wrap p-4 leading-relaxed" aria-label="Terminal de apresentação">
            {typed.split("\n").map((l, i) => (
              <span key={i} className={`block ${l.startsWith("$") ? "text-dim" : l.startsWith("●") ? "text-accent" : ""}`}>{l}</span>
            ))}
            <span className="caret text-accent">▌</span>
          </pre>
        </div>
      </div>

      <p aria-hidden className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] text-dim">scroll <span className="caret">↓</span></p>
    </section>
  );
}
