import { useEffect, useState } from "react";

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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-void/95">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-4 px-5 text-xs md:px-8">
        <a href="#top"><span className="text-accent">~/</span>eduarda<span className="caret text-accent">_</span></a>
        <nav className="hidden gap-7 md:flex">
          {links.map(([l, h], i) => (
            <a key={h} href={h} className="text-dim transition-colors hover:text-ink"><span className="text-accent">0{i + 1}.</span>{l}</a>
          ))}
        </nav>
        <span className="tabular-nums text-dim" aria-hidden>[{String(Math.round(p * 100)).padStart(3, "0")}%]</span>
      </div>
      <div aria-hidden className="h-px origin-left bg-accent" style={{ transform: `scaleX(${p})` }} />
    </header>
  );
}
