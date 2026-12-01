// Markdown mínimo para a demo do Scriptum: títulos, listas, citação, parágrafo
// e, dentro da linha, **negrito**, *itálico* e `código`. Não gera HTML (sem innerHTML).
export type Inline = { t: "text" | "b" | "i" | "code"; v: string };
export type Block = { t: "h1" | "h2" | "li" | "quote" | "p"; v: Inline[] };

export function parseInline(s: string): Inline[] {
  const out: Inline[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`/g;
  let last = 0;
  for (const m of s.matchAll(re)) {
    if (m.index > last) out.push({ t: "text", v: s.slice(last, m.index) });
    out.push(m[1] ? { t: "b", v: m[1] } : m[2] ? { t: "i", v: m[2] } : { t: "code", v: m[3] });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ t: "text", v: s.slice(last) });
  return out;
}

const prefixes: [string, Block["t"]][] = [["## ", "h2"], ["# ", "h1"], ["- ", "li"], ["> ", "quote"]];

export function parseMarkdown(src: string): Block[] {
  return src.split("\n").filter((l) => l.trim()).map((line) => {
    const hit = prefixes.find(([p]) => line.startsWith(p));
    return hit ? { t: hit[1], v: parseInline(line.slice(hit[0].length)) } : { t: "p", v: parseInline(line) };
  });
}
