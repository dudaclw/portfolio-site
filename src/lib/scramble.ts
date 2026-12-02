const glyphs = "!<>-_/[]{}=+*^?#01";

// p = 0..1: a parte já "decodificada" do texto cresce da esquerda pra direita
export function scrambleFrame(text: string, p: number, rand = Math.random) {
  const done = Math.floor(text.length * p);
  return [...text].map((c, i) => (i < done || c === " " ? c : glyphs[Math.floor(rand() * glyphs.length)])).join("");
}
