import { useEffect } from "react";

// grade do fundo que só aparece forte perto do cursor, com um brilho roxo
export default function Spotlight() {
  useEffect(() => {
    const s = document.documentElement.style;
    const on = (e: PointerEvent) => {
      s.setProperty("--px", `${e.clientX}px`);
      s.setProperty("--py", `${e.clientY}px`);
    };
    addEventListener("pointermove", on, { passive: true });
    return () => removeEventListener("pointermove", on);
  }, []);
  return <div aria-hidden className="spotlight" />;
}
