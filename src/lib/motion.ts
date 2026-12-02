import { useEffect, useRef, useState } from "react";
import { scrambleFrame } from "./scramble";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

// 0..1 enquanto uma seção alta passa pela tela (para conteúdo "preso" com sticky)
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      setP(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return [ref, p] as const;
}

export function useTyped(text: string, start: boolean, step = 2, ms = 16) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduced()) { setN(text.length); return; }
    let i = 0;
    const id = setInterval(() => { i += step; setN(Math.min(i, text.length)); if (i >= text.length) clearInterval(id); }, ms);
    return () => clearInterval(id);
  }, [start, text, step, ms]);
  return text.slice(0, n);
}

export function useScramble(text: string, start = true, ms = 900) {
  const [out, setOut] = useState(() => scrambleFrame(text, 0));
  useEffect(() => {
    if (!start) return;
    if (reduced()) { setOut(text); return; }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setOut(scrambleFrame(text, p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, start, ms]);
  return out;
}
