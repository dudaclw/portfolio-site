import { trackWhatsApp, waLink } from "@/lib/whatsapp";

export function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 font-pixel text-sm">
      <span className="border-2 border-current px-1.5 leading-tight">N°{n}</span><span aria-hidden className="h-0.5 w-10 bg-current" />{children}
    </p>
  );
}

// janela de sistema: barra de título grafite, botões quadrados, sombra dura
export function Window({ title, children, className = "", bodyClass = "bg-stone text-night", frame = "border-night shadow-hard" }: { title: string; children: React.ReactNode; className?: string; bodyClass?: string; frame?: string }) {
  return (
    <div className={`border-2 ${frame} ${className}`}>
      <div className="flex items-center justify-between gap-3 bg-night px-3 py-1.5 font-pixel text-[13px] text-ink">
        <span className="truncate">{title}</span>
        <span aria-hidden className="flex gap-1">
          {["_", "□", "×"].map((c) => <span key={c} className="grid size-4 place-items-center border border-ink/70 text-[10px] leading-none">{c}</span>)}
        </span>
      </div>
      <div className={bodyClass}>{children}</div>
    </div>
  );
}

export const h2 = "display text-6xl md:text-8xl";
const btn = "press group inline-flex items-center gap-4 border-2 py-1.5 pr-1.5 pl-5 font-pixel text-sm font-semibold uppercase";
// principal: laranja, borda e sombra grafite (fundo claro)
export const pillSolid = `${btn} border-night bg-accent text-black shadow-hard hover:bg-[#ff7a50]`;
// principal sobre o grafite: papel com sombra laranja
export const pillLight = `${btn} border-ink bg-ink text-night shadow-[5px_5px_0_var(--color-accent)] hover:bg-white`;
// secundário: só contorno
export const pillDark = `${btn} border-current hover:bg-accent hover:text-black`;

export function Arrow({ dir = "→", dark }: { dir?: string; dark?: boolean }) {
  return (
    <span aria-hidden className={`grid size-8 place-items-center text-sm transition-transform group-hover:translate-x-0.5 ${dark ? "bg-night text-ink" : "border-2 border-current"}`}>
      {dir}
    </span>
  );
}

export function WaLink({ origin, message, className, children, ...rest }: { origin: string; message: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener" onClick={() => trackWhatsApp(origin)} className={className} {...rest}>
      {children}
    </a>
  );
}
