import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [["#projetos", "Projetos"], ["#servicos", "Serviços"], ["#aplicacoes", "Aplicações"], ["#processo", "Processo"], ["#sobre", "Sobre"], ["#duvidas", "Dúvidas"]];

// barra de menu de sistema: papel, borda grafite, itens em fonte pixel
export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-night bg-bone text-night">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#inicio" aria-label="Eduarda Kacprzak, início"><Logo /></a>
        <nav aria-label="Principal" className="hidden items-center font-pixel text-sm lg:flex">
          {links.map(([href, label]) => <a key={href} href={href} className="px-3 py-1 hover:bg-night hover:text-ink">{label}</a>)}
        </nav>
        <a href="#contato" className="press hidden items-center gap-2 border-2 border-night bg-accent px-3 py-1 font-pixel text-sm text-black shadow-hard-sm lg:inline-flex">
          Pedir orçamento
        </a>
        <button className="border-2 border-night px-2 py-0.5 font-pixel text-sm lg:hidden" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
          <span aria-hidden>{open ? "Fechar" : "Menu"}</span>
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="h-[calc(100dvh-3.5rem)] bg-bone px-5 pt-4 lg:hidden">
          {[...links, ["#contato", "Contato"]].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="display block border-b-2 border-night py-4 text-5xl hover:bg-night hover:text-ink">{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
