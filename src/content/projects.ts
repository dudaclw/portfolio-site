export type Project = {
  slug: string;
  name: string;
  status: "entregue" | "proposta";
  category: "salao" | "restaurante" | "outro";
  shortLine: string;
  context?: string;
  solution: string;
  highlights: string[];
  testimonial?: { text: string; author: string };
  url: string;
  cover: string;
  mobileCover: string;
  coverAlt: string;
  order: number;
};

export const projects: Project[] = [
  {
    slug: "kauffhair",
    name: "Kauffhair",
    status: "entregue",
    category: "salao",
    shortLine: "Site do salão da Vivi, especialista em mechas, penteados e noivas.",
    context:
      "O salão atendia tudo pelo Instagram e pelo WhatsApp, sem um lugar que mostrasse cada serviço e cada profissional.",
    solution:
      "Um site com uma seção por serviço, antes e depois interativo, galeria de penteados por ocasião, processo de noivas em 3 etapas e um botão de WhatsApp com mensagem pronta para cada serviço.",
    highlights: ["Comparador antes/depois", "Equipe por especialidade", "Perguntas frequentes"],
    // testimonial: { text: "[Depoimento da Vivi]", author: "Vivi, Kauffhair" },
    url: "https://kauffhair.vercel.app",
    cover: "/projects/kauffhair.jpg",
    mobileCover: "/projects/kauffhair-mobile.jpg",
    coverAlt: "Página inicial do site Kauffhair no computador",
    order: 1,
  },
  {
    slug: "casa-do-joao",
    name: "Casa do João",
    status: "proposta",
    category: "restaurante",
    shortLine: "Restaurante e bar com duas unidades em Cascavel.",
    context:
      "Duas casas com cardápios e horários diferentes, e reservas feitas por telefone e mensagem solta.",
    solution:
      "Cardápio digital com 123 itens e filtros (vegetariano, sem glúten, sem lactose), status de aberto/fechado em tempo real por unidade e reserva em etapas que chega pronta no WhatsApp — com os pratos que o cliente salvou.",
    highlights: ["Duas unidades", "Filtros alimentares", "Pratos salvos vão na reserva"],
    url: "https://proposta-site-casa-do-joao.vercel.app",
    cover: "/projects/casa-do-joao.jpg",
    mobileCover: "/projects/casa-do-joao-mobile.jpg",
    coverAlt: "Página inicial da proposta de site da Casa do João",
    order: 2,
  },
  {
    slug: "la-mafia",
    name: "La Mafia Trattoria",
    status: "proposta",
    category: "restaurante",
    shortLine: "Trattoria italiana com identidade forte e cardápio extenso.",
    solution:
      "Cardápio com 67 pratos e preços por categoria, horário da semana com o dia atual destacado, atalhos para delivery e reserva com mensagem pronta.",
    highlights: ["Texto no tom da marca", "Horário dinâmico", "Links de delivery"],
    url: "https://proposta-site-la-mafia.vercel.app",
    cover: "/projects/la-mafia.jpg",
    mobileCover: "/projects/la-mafia-mobile.jpg",
    coverAlt: "Página inicial da proposta de site da La Mafia Trattoria",
    order: 3,
  },
  {
    slug: "montlibanes",
    name: "MontLibânês",
    status: "proposta",
    category: "restaurante",
    shortLine: "Restaurante sírio-libanês com 30 anos de tradição.",
    solution:
      "Visual que mistura árabe e português, rodízio com preço em destaque, prévia do cardápio com fotos, galeria e números da casa (anos, nota no Google, avaliações).",
    highlights: ["Identidade cultural", "Rodízio em destaque", "Como chegar"],
    url: "https://proposta-site-montlibanes.vercel.app",
    cover: "/projects/montlibanes.jpg",
    mobileCover: "/projects/montlibanes-mobile.jpg",
    coverAlt: "Página inicial da proposta de site do MontLibânês",
    order: 4,
  },
].sort((a, b) => a.order - b.order) as Project[];
