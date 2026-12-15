import { trackWhatsApp, waLink } from "@/lib/whatsapp";
import { useInView, useScramble } from "@/lib/motion";

const btn = "group inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors";
export const btnSolid = `${btn} border-accent bg-accent text-black hover:bg-transparent hover:text-accent`;
export const btnGhost = `${btn} glass text-ink hover:border-accent hover:text-accent`;

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.15);
  return <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function SectionHead({ n, tag, title, sub, right }: { n: string; tag: string; title: string; sub?: string; right?: React.ReactNode }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);
  const t = useScramble(title, seen);
  return (
    <div ref={ref} className="mx-auto w-full max-w-7xl px-5 md:px-8">
      <p className="flex items-center gap-3 text-xs text-dim">
        <span className="text-accent">{n}</span><span aria-hidden className="h-px w-12 bg-line" />// {tag}
        {right && <span className="ml-auto tabular-nums">{right}</span>}
      </p>
      <h2 className="display mt-4 text-5xl md:text-8xl" aria-label={title}><span aria-hidden>{t}</span></h2>
      {sub && <p className="mt-4 max-w-xl text-sm leading-relaxed text-dim">{sub}</p>}
    </div>
  );
}

export function WaLink({ origin, message, className, children, ...rest }: { origin: string; message: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener" onClick={() => trackWhatsApp(origin)} className={className} {...rest}>
      {children}
    </a>
  );
}
