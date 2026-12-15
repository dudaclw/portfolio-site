import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { trackWhatsApp, waLink } from "@/lib/whatsapp";

const go = (h: string) => () => document.querySelector(h)?.scrollIntoView({ behavior: "smooth" });
const tab = (u: string) => () => window.open(u, "_blank", "noopener");

const cmds = [
  { group: "ir para", label: "início", hint: "#top", run: go("#top") },
  { group: "ir para", label: "projetos web", hint: "#web", run: go("#web") },
  { group: "ir para", label: "projetos dev", hint: "#dev", run: go("#dev") },
  { group: "ir para", label: "processo", hint: "#processo", run: go("#processo") },
  { group: "ir para", label: "contato", hint: "#contato", run: go("#contato") },
  { group: "falar comigo", label: "chamar no whatsapp", hint: "wa.me", run: () => { trackWhatsApp("cmdk"); tab(waLink(`Olá, ${site.firstName}! Vi seu portfólio.`))(); } },
  { group: "falar comigo", label: "mandar email", hint: site.email, run: () => { location.href = `mailto:${site.email}`; } },
  { group: "links", label: "abrir github", hint: "github.com/dudaclw", run: tab(site.github) },
  { group: "links", label: "ver o código deste site", hint: "portfolio-site", run: tab(`${site.github}/portfolio-site`) },
];

export const openPalette = () => dispatchEvent(new Event("cmdk"));

export default function CommandPalette() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const list = cmds.filter((c) => `${c.group} ${c.label} ${c.hint}`.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const show = () => { const d = dlg.current!; if (d.open) return d.close(); setQ(""); setI(0); d.showModal(); };
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); show(); } };
    addEventListener("keydown", key);
    addEventListener("cmdk", show);
    return () => { removeEventListener("keydown", key); removeEventListener("cmdk", show); };
  }, []);

  const run = (n: number) => { const c = list[n]; if (!c) return; dlg.current!.close(); c.run(); };
  const nav = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((i + 1) % list.length); }
    if (e.key === "ArrowUp") { e.preventDefault(); setI((i - 1 + list.length) % list.length); }
    if (e.key === "Enter") run(i);
  };

  return (
    <dialog ref={dlg} aria-label="Comandos" onClick={(e) => e.target === dlg.current && dlg.current.close()}
      className="glass mx-auto mt-[14vh] w-[min(560px,92vw)] overflow-hidden rounded-2xl bg-void/75 p-0 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm">
      <div className="flex items-center gap-3 border-b border-white/10 px-4">
        <span className="text-accent">&gt;</span>
        <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={nav}
          placeholder="digite um comando…" aria-label="Buscar comando" role="combobox" aria-expanded aria-controls="cmdk-list"
          className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-dim" />
        <kbd className="rounded border border-white/10 px-1.5 text-[10px] text-dim">esc</kbd>
      </div>
      <ul id="cmdk-list" role="listbox" className="max-h-[50vh] overflow-auto p-2 text-sm">
        {list.map((c, n) => (
          <li key={c.label}>
            {(n === 0 || list[n - 1].group !== c.group) && <p className="px-3 pb-1 pt-3 text-[10px] uppercase tracking-[0.18em] text-dim">{c.group}</p>}
            <button role="option" aria-selected={n === i} onMouseEnter={() => setI(n)} onClick={() => run(n)}
              className={`flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left ${n === i ? "bg-accent/15 text-ink" : "text-ink/80"}`}>
              <span>{n === i && <span className="text-accent">▸ </span>}{c.label}</span>
              <span className="truncate text-[11px] text-dim">{c.hint}</span>
            </button>
          </li>
        ))}
        {!list.length && <li className="px-3 py-6 text-center text-dim">nenhum comando para “{q}”</li>}
      </ul>
    </dialog>
  );
}
