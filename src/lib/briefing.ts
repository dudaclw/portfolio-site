export type Briefing = { nome: string; negocio: string; tipo: string; temSite: string; itens: string[]; obs: string };

const temSiteFrase: Record<string, string> = {
  Sim: "Já tenho site.",
  Não: "Ainda não tenho site.",
  "Tenho mas quero refazer": "Tenho site, mas quero refazer.",
};

export function buildBriefing(to: string, b: Briefing) {
  return [
    `Olá, ${to}! Sou ${b.nome.trim()}, do ${b.negocio.trim()} (${b.tipo}).`,
    temSiteFrase[b.temSite],
    b.itens.length > 0 && `Preciso de: ${b.itens.join(", ")}.`,
    b.obs.trim() && `Observações: ${b.obs.trim()}`,
  ].filter(Boolean).join("\n");
}
