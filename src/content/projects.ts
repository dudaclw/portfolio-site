// sites (web). Capas em public/projects, as do GitHub vêm de docs/screenshot.png de cada repositório.
export type Project = {
  slug: string;
  name: string;
  status: "cliente" | "no-ar" | "proposta";
  shortLine: string;
  highlights: string[];
  url: string;
  cover: string;
  coverAlt: string;
};

export const projects: Project[] = [
  {
    slug: "kauffhair", name: "Kauffhair", status: "cliente",
    shortLine: "Landing page do salão especialista em mechas, penteados de evento e noivas.",
    highlights: ["Serviços por especialidade", "Antes e depois", "Agendamento pelo WhatsApp"],
    url: "https://kauffhair.vercel.app",
    cover: "/projects/kauffhair.jpg", coverAlt: "Topo da landing page da Kauffhair",
  },
  {
    slug: "mias-crochet", name: "Mia's Crochet", status: "no-ar",
    shortLine: "Loja-vitrine de crochê feito à mão, com catálogo e pedido pelo WhatsApp.",
    highlights: ["Pronta entrega e sob encomenda", "Página de cada peça", "Catálogo no Supabase"],
    url: "https://crochet-shop-five.vercel.app",
    cover: "/projects/mias-crochet.jpg", coverAlt: "Página inicial da Mia's Crochet",
  },
  {
    slug: "casa-do-joao", name: "Casa do João", status: "proposta",
    shortLine: "Restaurante e bar com duas unidades em Cascavel.",
    highlights: ["Cardápio das duas unidades", "Filtros alimentares", "Reserva pelo WhatsApp"],
    url: "https://proposta-site-casa-do-joao.vercel.app",
    cover: "/projects/casa-do-joao.jpg", coverAlt: "Página inicial da proposta de site da Casa do João",
  },
  {
    slug: "la-mafia", name: "La Mafia Trattoria", status: "proposta",
    shortLine: "Trattoria italiana com identidade forte e cardápio extenso.",
    highlights: ["Texto no tom da marca", "Horário dinâmico", "Links de delivery"],
    url: "https://la-mafia-site.vercel.app",
    cover: "/projects/la-mafia.jpg", coverAlt: "Página inicial da proposta de site da La Mafia Trattoria",
  },
  {
    slug: "montlibanes", name: "MontLibanês", status: "proposta",
    shortLine: "Restaurante sírio-libanês com 30 anos de tradição.",
    highlights: ["Identidade cultural", "Rodízio em destaque", "Como chegar"],
    url: "https://montlibanes-site.vercel.app",
    cover: "/projects/montlibanes.jpg", coverAlt: "Página inicial da proposta de site do MontLibanês",
  },
];
