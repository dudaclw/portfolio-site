import { site } from "./site";

// nomes e capas seguem o README de cada repositório (docs/screenshot.png)
export type DevProject = { slug: string; name: string; kind: string; desc: string; stack: string[]; repo: string; url?: string; cover?: string; note?: string };

const gh = (r: string) => `${site.github}/${r}`;

export const devProjects: DevProject[] = [
  {
    slug: "scriptum", name: "Scriptum", kind: "app full-stack",
    desc: "App de notas em Markdown com tags, notas fixadas e busca instantânea (Cmd/Ctrl + K). API REST com cadastro, verificação por e-mail e login com JWT.",
    stack: ["React 19", "Tiptap", "Java 21", "Spring Boot", "PostgreSQL", "Docker"],
    repo: gh("scriptum-backend"), url: "https://scriptum-self.vercel.app", cover: "/projects/scriptum.jpg",
    note: "Projeto em grupo da faculdade.",
  },
  {
    slug: "painelImplantacoes", name: "Painel de Implantações", kind: "dashboard",
    desc: "KPIs com comparação mês a mês, previsão de entregas, Gantt por responsável e calendário de Go Live. Regras de negócio cobertas por 134 testes.",
    stack: ["React 19", "TypeScript", "TanStack Query", "Chart.js", "Vitest", "Express"],
    repo: gh("projects-dashboard"), url: "https://projects-dashboard-henna-tau.vercel.app", cover: "/projects/projects-dashboard.jpg",
  },
  {
    slug: "glicoBuddy", name: "Glico Buddy", kind: "saúde",
    desc: "Registro de glicemia com cara de jogo cozy: cada medição vira progresso numa fazendinha, com missões diárias, sequências, histórico e relatórios.",
    stack: ["React 19", "TanStack Start", "TypeScript", "Supabase"],
    repo: gh("glico-buddy"), url: "https://glico-buddy.vercel.app", cover: "/projects/glico-buddy.jpg",
  },
  {
    slug: "capacityView", name: "Capacity View", kind: "gestão de equipe",
    desc: "Calendário de capacidade: quem está em qual projeto e quando, sobrealocação, ausências e simulação de alocações antes de confirmar.",
    stack: ["React 19", "Vite", "TypeScript", "shadcn/ui"],
    repo: gh("capacity-view"), url: "https://capacity-view.vercel.app", cover: "/projects/capacity-view.jpg",
  },
  {
    slug: "projetosAgeis", name: "Portfólio de projetos ágeis", kind: "produtividade",
    desc: "Backlog, sprints, capacidade da equipe, burndown e velocity. Roda inteiro no computador, sem login e sem rede.",
    stack: ["Next.js 16", "TypeScript", "Zod", "Vitest", "Playwright"],
    repo: gh("portfolio-tool"), cover: "/projects/portfolio-tool.jpg",
  },
  {
    slug: "trackYourPace", name: "Track Your Pace", kind: "hábitos",
    desc: "Acompanhe hobbies sem pressão: registro de atividades, streaks, diário e evolução no histórico.",
    stack: ["React 18", "Vite", "TypeScript", "shadcn/ui"],
    repo: gh("track-your-pace"), url: "https://track-your-pace.vercel.app", cover: "/projects/track-your-pace.jpg",
  },
  {
    slug: "retro128", name: "Retrô 128", kind: "devops",
    desc: "Loja fictícia usada para investigar incidentes em produção: painel de logs, deploy automático e rollback por versão.",
    stack: ["JavaScript", "GitHub Actions", "GitHub Pages"], repo: gh("retro128-loja"),
  },
  {
    slug: "streamingDados", name: "Streaming em dados", kind: "ciência de dados",
    desc: "Mineração dos catálogos de Netflix, Disney+ e Prime Video para prever o sucesso de um título.",
    stack: ["Python", "pandas"], repo: gh("streaming-success-datamining"),
  },
];
