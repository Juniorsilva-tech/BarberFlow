import {
  ActivityItem,
  Appointment,
  Barber,
  ClientProfile,
  FaqItem,
  Feature,
  GalleryItem,
  HeroStat,
  MetricCard,
  PricingTier,
  RevenuePoint,
  ServiceCard,
  ServiceMixPoint,
  Testimonial
} from "@/types";

export const heroStats: HeroStat[] = [
  { label: "ocupação semanal", value: "87%" },
  { label: "ticket por visita", value: "R$ 128" },
  { label: "no-shows", value: "-32%" }
];

export const platformFeatures: Feature[] = [
  {
    eyebrow: "Operação",
    title: "Agenda viva, sem ruído operacional",
    description:
      "Confirmações, encaixes e disponibilidade em uma leitura rápida para manter a casa cheia sem perder ritmo."
  },
  {
    eyebrow: "Relacionamento",
    title: "Clientes recorrentes tratados como ativo",
    description:
      "Histórico, ticket, preferências e frequência organizados para elevar retenção e aumentar upsell de forma natural."
  },
  {
    eyebrow: "Inteligência",
    title: "Métricas que orientam decisão",
    description:
      "Faturamento, serviço mais rentável, barbeiro com maior recorrência e fluxo diário prontos para ação."
  }
];

export const barbers: Barber[] = [
  {
    name: "Rafael Costa",
    role: "Master Barber",
    experience: "11 anos",
    focus: "Fade técnico e acabamento de navalha",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Mateus Lima",
    role: "Style Director",
    experience: "8 anos",
    focus: "Visagismo masculino e barba executiva",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Caio Teixeira",
    role: "Senior Barber",
    experience: "6 anos",
    focus: "Cortes clássicos, textura e finalização de assinatura",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Henrique Prado",
    role: "Sócio, Northline Barber Club",
    quote:
      "O BarberFlow deixou a operação precisa. A equipe ganhou ritmo e o cliente percebeu consistência alta em cada contato."
  },
  {
    name: "João Arcoverde",
    role: "Founder, Faro Grooming",
    quote:
      "Finalmente um painel que parece produto real. Agenda, clientes e receita conversam sem virar uma bagunça visual."
  },
  {
    name: "Lucas Mattar",
    role: "Owner, Atlas Barber House",
    quote:
      "A leitura das métricas ficou simples. Tomamos decisão mais rápido e reduzimos falta em poucos dias."
  }
];

export const gallery: GalleryItem[] = [
  {
    title: "Recepção, cadeira e saída em fluxo contínuo",
    subtitle: "A operação gira com cadência, sem ruído visual ou operacional",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Ambiente editorial",
    subtitle: "Materiais escuros, luz controlada e identidade masculina bem dirigida",
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Detalhe de execução",
    subtitle: "Precisão de corte, produto e acabamento como linguagem de marca",
    image:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=80"
  }
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Studio",
    price: "R$ 149/mês",
    description: "Para barbearias enxutas que querem operação limpa e visual refinado.",
    features: ["Agenda inteligente", "Cadastro de clientes", "Dashboard essencial", "WhatsApp CTA pronto"]
  },
  {
    name: "Signature",
    price: "R$ 299/mês",
    description: "Estrutura ideal para times em crescimento e ticket médio acima da praça.",
    features: [
      "Tudo do Studio",
      "Métricas avançadas",
      "Relatórios por barbeiro",
      "Leitura operacional mais densa"
    ],
    highlighted: true
  },
  {
    name: "Flagship",
    price: "Sob consulta",
    description: "Para operações com múltiplas cadeiras, foco em retenção e padrão de marca elevado.",
    features: ["Multiunidade", "Fluxos customizados", "Onboarding dedicado", "Consultoria de operação"]
  }
];

export const faqItems: FaqItem[] = [
  {
    question: "O BarberFlow já vem com agendamento online?",
    answer:
      "Este projeto demonstra a camada de produto e operação. O fluxo usa dados mockados, sem backend ou integrações reais."
  },
  {
    question: "Consigo adaptar a identidade para outra barbearia?",
    answer:
      "Sim. A base foi estruturada com tokens visuais, dados centralizados e componentes reutilizáveis para customização rápida."
  },
  {
    question: "Esse projeto está pronto para evoluir?",
    answer:
      "A arquitetura foi separada em app, components, features, hooks, services, types, data e styles para suportar crescimento."
  }
];

export const metrics: MetricCard[] = [
  {
    title: "Faturamento do mês",
    value: "R$ 48.200",
    delta: "+14%",
    detail: "comparado aos últimos 30 dias"
  },
  {
    title: "Ocupação da agenda",
    value: "87%",
    delta: "+6%",
    detail: "pico entre 18h e 21h"
  },
  {
    title: "Ticket médio",
    value: "R$ 128",
    delta: "+9%",
    detail: "combos de assinatura puxando margem"
  },
  {
    title: "Retenção de clientes",
    value: "74%",
    delta: "+4%",
    detail: "recorrência acima da meta"
  }
];

export const revenueSeries: RevenuePoint[] = [
  { name: "Seg", revenue: 5400, appointments: 34 },
  { name: "Ter", revenue: 6200, appointments: 38 },
  { name: "Qua", revenue: 5900, appointments: 37 },
  { name: "Qui", revenue: 7100, appointments: 42 },
  { name: "Sex", revenue: 9300, appointments: 58 },
  { name: "Sáb", revenue: 11800, appointments: 69 }
];

export const serviceMix: ServiceMixPoint[] = [
  { name: "Corte Premium", value: 38, fill: "#B8955D" },
  { name: "Barba Executiva", value: 24, fill: "#D9C3A0" },
  { name: "Combo Signature", value: 20, fill: "#87704B" },
  { name: "Tratamentos", value: 18, fill: "#645339" }
];

export const todayAppointments: Appointment[] = [
  {
    id: "apt-1",
    client: "Gustavo Nunes",
    service: "Combo Signature",
    barber: "Rafael Costa",
    time: "09:00",
    endTime: "09:50",
    status: "Em atendimento",
    room: "Chair 01"
  },
  {
    id: "apt-2",
    client: "Bruno Ferraz",
    service: "Corte Premium",
    barber: "Mateus Lima",
    time: "10:00",
    endTime: "10:40",
    status: "Confirmado",
    room: "Chair 02"
  },
  {
    id: "apt-3",
    client: "Daniel Moraes",
    service: "Barba Executiva",
    barber: "Caio Teixeira",
    time: "11:30",
    endTime: "12:00",
    status: "Chegando",
    room: "Chair 03"
  },
  {
    id: "apt-4",
    client: "Pedro Sena",
    service: "Corte + Pigmentação",
    barber: "Rafael Costa",
    time: "14:20",
    endTime: "15:10",
    status: "Atrasado",
    room: "Chair 01"
  },
  {
    id: "apt-5",
    client: "Thiago Paiva",
    service: "Corte Premium",
    barber: "Mateus Lima",
    time: "16:00",
    endTime: "16:40",
    status: "Confirmado",
    room: "Chair 02"
  }
];

export const clients: ClientProfile[] = [
  {
    id: "cl-1",
    name: "Gustavo Nunes",
    tag: "Alta recorrência",
    initials: "GN",
    status: "VIP",
    lastVisit: "Hoje, 09:00",
    lifetimeValue: 2480,
    favoriteService: "Combo Signature",
    phone: "(11) 98234-9921"
  },
  {
    id: "cl-2",
    name: "Henrique Diniz",
    tag: "Sem faltar há 9 meses",
    initials: "HD",
    status: "Recorrente",
    lastVisit: "Ontem, 18:40",
    lifetimeValue: 1760,
    favoriteService: "Corte Premium",
    phone: "(11) 97331-1058"
  },
  {
    id: "cl-3",
    name: "Lucas Mattar",
    tag: "Entrou via indicação",
    initials: "LM",
    status: "Novo",
    lastVisit: "08 mai, 14:20",
    lifetimeValue: 380,
    favoriteService: "Barba Executiva",
    phone: "(11) 99210-7748"
  },
  {
    id: "cl-4",
    name: "Daniel Moraes",
    tag: "Gosta de upgrades",
    initials: "DM",
    status: "Recorrente",
    lastVisit: "Hoje, 11:30",
    lifetimeValue: 2140,
    favoriteService: "Corte + Pigmentação",
    phone: "(11) 98843-2217"
  },
  {
    id: "cl-5",
    name: "Bruno Ferraz",
    tag: "Sem visita há 45 dias",
    initials: "BF",
    status: "Inativo",
    lastVisit: "26 mar, 10:00",
    lifetimeValue: 920,
    favoriteService: "Corte Tradicional",
    phone: "(11) 98117-5602"
  }
];

export const services: ServiceCard[] = [
  {
    name: "Corte Premium",
    category: "Cabelo",
    duration: "40 min",
    price: 95,
    demand: "Alta",
    description: "Consultoria rápida, corte técnico e finalização com styling limpo."
  },
  {
    name: "Barba Executiva",
    category: "Barba",
    duration: "30 min",
    price: 65,
    demand: "Média",
    description: "Desenho de barba, toalha quente e acabamento de navalha."
  },
  {
    name: "Combo Signature",
    category: "Combo",
    duration: "50 min",
    price: 140,
    demand: "Alta",
    description: "Corte de assinatura + barba executiva em um fluxo otimizado."
  },
  {
    name: "Corte + Pigmentação",
    category: "Tratamento",
    duration: "50 min",
    price: 165,
    demand: "Alta",
    description: "Correção de fios brancos com resultado discreto e natural."
  },
  {
    name: "Spa Facial Rápido",
    category: "Tratamento",
    duration: "25 min",
    price: 75,
    demand: "Baixa",
    description: "Limpeza, hidratação e recuperação de pele para rotina urbana."
  },
  {
    name: "Ritual Noivo",
    category: "Experiência",
    duration: "90 min",
    price: 320,
    demand: "Sob reserva",
    description: "Pacote especial com grooming completo e atendimento reservado."
  }
];

export const recentActivity: ActivityItem[] = [
  {
    title: "Novo cliente convertido",
    description: "Lucas Mattar confirmou retorno para daqui a 21 dias.",
    time: "há 12 min"
  },
  {
    title: "Upgrade vendido",
    description: "Daniel Moraes adicionou pigmentação ao corte de assinatura.",
    time: "há 27 min"
  },
  {
    title: "Agenda abriu vaga",
    description: "Cancelamento às 17:20 liberou encaixe na Chair 03.",
    time: "há 41 min"
  }
];
