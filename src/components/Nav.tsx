import { useEffect, useState } from "react";
import { openPalette } from "./CommandPalette";

const links = [["web", "#web"], ["dev", "#dev"], ["processo", "#processo"], ["contato", "#contato"]];

export default function Nav() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement; setP(h.scrollTop / (h.scrollHeight - innerHeight || 1)); };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="glass fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl overflow-hidden rounded-2xl">
      <div className="flex h-12 items-center justify-between gap-4 px-5 text-xs md:px-8">
        <a href="#top"><span className="text-accent">~/</span>dudaclw<span className="caret text-accent">_</span></a>
        <nav className="hidden gap-7 md:flex">
          {links.map(([l, h], i) => (
            <a key={h} href={h} className="text-dim transition-colors hover:text-ink"><span className="text-accent">0{i + 1}.</span>{l}</a>
          ))}
        </nav>
        <span className="flex items-center gap-3">
          <button onClick={openPalette} aria-label="Abrir comandos (Cmd ou Ctrl + K)"
            className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-dim transition-colors hover:border-accent hover:text-accent">⌘K</button>
          <span className="hidden tabular-nums text-dim sm:inline" aria-hidden>[{String(Math.round(p * 100)).padStart(3, "0")}%]</span>
        </span>
      </div>
      <div aria-hidden className="h-px origin-left bg-accent" style={{ transform: `scaleX(${p})` }} />
    </header>
  );
}
