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
  { label: "ocupação da agenda", value: "87%" },
  { label: "ticket por atendimento", value: "R$ 128" },
  { label: "faltas no mês", value: "-32%" }
];

export const platformFeatures: Feature[] = [
  {
    eyebrow: "Operação",
    title: "Uma agenda que recusa conflito",
    description:
      "As janelas livres saem da duração do serviço e do horário de cada barbeiro. Encaixe em cima de outro atendimento é bloqueado com o motivo na tela.",
    proof: "nenhum cliente marcado na cadeira ocupada"
  },
  {
    eyebrow: "Relacionamento",
    title: "Cliente com histórico, não só nome",
    description:
      "Última visita, total já gasto e serviço favorito na mesma linha, com busca por nome e filtro por status.",
    proof: "quem não aparece há meses fica visível"
  },
  {
    eyebrow: "Inteligência",
    title: "Números que saem da agenda",
    description:
      "Ocupação, receita prevista, ticket médio e carga de cada barbeiro calculados dos atendimentos do dia, não digitados à mão.",
    proof: "nenhum número fixo no código"
  }
];

export const barbers: Barber[] = [
  {
    name: "Rafael Costa",
    role: "Barbeiro-chefe",
    experience: "11 anos",
    focus: "Fade técnico e acabamento de navalha",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Mateus Lima",
    role: "Especialista em barba",
    experience: "8 anos",
    focus: "Visagismo masculino e barba executiva",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Caio Teixeira",
    role: "Barbeiro sênior",
    experience: "6 anos",
    focus: "Cortes clássicos, textura e finalização de assinatura",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Henrique Prado",
    role: "Sócio, Northline Barber Club (personagem fictício)",
    quote:
      "Parei de descobrir horário furado só quando o cliente já estava na porta. O sistema não deixa marcar em cima."
  },
  {
    name: "João Arcoverde",
    role: "Dono, Faro Grooming (personagem fictício)",
    quote:
      "Abro o painel de manhã e já sei quanto o dia deve render e qual cadeira está ociosa. Antes eu só descobria no fechamento."
  },
  {
    name: "Lucas Mattar",
    role: "Dono, Atlas Barber House (personagem fictício)",
    quote:
      "Consigo ver quem não volta há meses e ligar antes de perder o cliente de vez."
  }
];

export const gallery: GalleryItem[] = [
  {
    title: "Da recepção à saída",
    subtitle: "Check-in, atendimento e pagamento sem fila no balcão",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "O ambiente",
    subtitle: "Iluminação baixa, materiais escuros e espelho por cadeira",
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "O acabamento",
    subtitle: "Navalha, toalha quente e finalização revisada antes do espelho",
    image:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=80"
  }
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Studio",
    price: "R$ 149/mês",
    description: "Para barbearia de uma ou duas cadeiras, com um barbeiro cuidando da agenda.",
    features: ["Agenda com bloqueio de conflito", "Cadastro de clientes", "Painel do dia", "Botão de WhatsApp na página"]
  },
  {
    name: "Signature",
    price: "R$ 299/mês",
    description: "Para equipe de três a cinco barbeiros que já disputa cadeira no fim de semana.",
    features: [
      "Tudo do Studio",
      "Ocupação e receita por dia",
      "Relatório por barbeiro e por serviço",
      "Carga de cada cadeira no turno"
    ],
    highlighted: true
  },
  {
    name: "Flagship",
    price: "Sob consulta",
    description: "Para quem tem mais de uma unidade e precisa comparar praças.",
    features: ["Várias unidades", "Regras de agenda sob medida", "Implantação acompanhada", "Suporte por telefone"]
  }
];

export const faqItems: FaqItem[] = [
  {
    question: "Dá para usar na minha barbearia hoje?",
    answer:
      "Ainda não. Este é um projeto de portfólio: as regras de agenda são reais e testadas, mas os dados ficam na memória do navegador. Sem banco, login ou integração."
  },
  {
    question: "As regras de agenda funcionam mesmo?",
    answer:
      "Sim. Janela livre, conflito de barbeiro, conflito de cadeira e horário fora do expediente são calculados por um módulo próprio, coberto por testes automatizados."
  },
  {
    question: "O que falta para virar produto?",
    answer:
      "Banco de dados, autenticação e agenda de vários dias. A separação entre regra, dados e interface foi feita justamente para essa troca não exigir reescrita."
  }
];

/** Indicadores estáticos do mês. A ocupação do dia é calculada em `booking-service`. */
export const metrics: MetricCard[] = [
  {
    title: "Faturamento do mês",
    value: "R$ 48.200",
    delta: "+14%",
    detail: "contra os 30 dias anteriores"
  },
  {
    title: "Retenção de clientes",
    value: "74%",
    delta: "+4%",
    detail: "clientes que voltaram em até 30 dias"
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
    room: "Cadeira 01"
  },
  {
    id: "apt-2",
    client: "Henrique Prado",
    service: "Corte Premium",
    barber: "Mateus Lima",
    time: "09:15",
    endTime: "09:55",
    status: "Em atendimento",
    room: "Cadeira 02"
  },
  {
    id: "apt-3",
    client: "Daniel Moraes",
    service: "Barba Executiva",
    barber: "Caio Teixeira",
    time: "09:30",
    endTime: "10:00",
    status: "Em atendimento",
    room: "Cadeira 03"
  },
  {
    id: "apt-4",
    client: "Bruno Ferraz",
    service: "Corte Premium",
    barber: "Rafael Costa",
    time: "10:00",
    endTime: "10:40",
    status: "Chegando",
    room: "Cadeira 01"
  },
  {
    id: "apt-5",
    client: "Lucas Mattar",
    service: "Barba Executiva",
    barber: "Mateus Lima",
    time: "10:00",
    endTime: "10:30",
    status: "Chegando",
    room: "Cadeira 02"
  },
  {
    id: "apt-6",
    client: "Vinícius Aragão",
    service: "Corte Premium",
    barber: "Caio Teixeira",
    time: "10:10",
    endTime: "10:50",
    status: "Confirmado",
    room: "Cadeira 03"
  },
  {
    id: "apt-7",
    client: "João Arcoverde",
    service: "Combo Signature",
    barber: "Mateus Lima",
    time: "10:40",
    endTime: "11:30",
    status: "Confirmado",
    room: "Cadeira 02"
  },
  {
    id: "apt-8",
    client: "Eduardo Bastos",
    service: "Barba Executiva",
    barber: "Rafael Costa",
    time: "11:00",
    endTime: "11:30",
    status: "Confirmado",
    room: "Cadeira 01"
  },
  {
    id: "apt-9",
    client: "Rodrigo Sampaio",
    service: "Barba Executiva",
    barber: "Caio Teixeira",
    time: "11:30",
    endTime: "12:00",
    status: "Confirmado",
    room: "Cadeira 03"
  },
  {
    id: "apt-10",
    client: "Felipe Andrade",
    service: "Corte Premium",
    barber: "Mateus Lima",
    time: "12:00",
    endTime: "12:40",
    status: "Confirmado",
    room: "Cadeira 02"
  },
  {
    id: "apt-11",
    client: "Otávio Rangel",
    service: "Corte Premium",
    barber: "Rafael Costa",
    time: "12:30",
    endTime: "13:10",
    status: "Confirmado",
    room: "Cadeira 01"
  },
  {
    id: "apt-12",
    client: "Marcelo Duarte",
    service: "Corte + Pigmentação",
    barber: "Caio Teixeira",
    time: "13:00",
    endTime: "13:50",
    status: "Confirmado",
    room: "Cadeira 03"
  },
  {
    id: "apt-13",
    client: "André Pontes",
    service: "Spa Facial Rápido",
    barber: "Mateus Lima",
    time: "14:00",
    endTime: "14:25",
    status: "Confirmado",
    room: "Cadeira 02"
  },
  {
    id: "apt-14",
    client: "Pedro Sena",
    service: "Corte + Pigmentação",
    barber: "Rafael Costa",
    time: "14:20",
    endTime: "15:10",
    status: "Atrasado",
    room: "Cadeira 01"
  },
  {
    id: "apt-15",
    client: "Ricardo Vilela",
    service: "Corte Premium",
    barber: "Caio Teixeira",
    time: "14:30",
    endTime: "15:10",
    status: "Confirmado",
    room: "Cadeira 03"
  },
  {
    id: "apt-16",
    client: "Leandro Bittencourt",
    service: "Combo Signature",
    barber: "Mateus Lima",
    time: "15:00",
    endTime: "15:50",
    status: "Confirmado",
    room: "Cadeira 02"
  },
  {
    id: "apt-17",
    client: "Fábio Queiroz",
    service: "Corte Premium",
    barber: "Rafael Costa",
    time: "15:30",
    endTime: "16:10",
    status: "Confirmado",
    room: "Cadeira 01"
  },
  {
    id: "apt-18",
    client: "Thiago Paiva",
    service: "Corte Premium",
    barber: "Mateus Lima",
    time: "16:00",
    endTime: "16:40",
    status: "Confirmado",
    room: "Cadeira 02"
  },
  {
    id: "apt-19",
    client: "Igor Salgado",
    service: "Spa Facial Rápido",
    barber: "Caio Teixeira",
    time: "16:00",
    endTime: "16:25",
    status: "Confirmado",
    room: "Cadeira 04"
  },
  {
    id: "apt-20",
    client: "Renato Beltrão",
    service: "Ritual Noivo",
    barber: "Rafael Costa",
    time: "17:00",
    endTime: "18:30",
    status: "Confirmado",
    room: "Cadeira 04"
  },
  {
    id: "apt-21",
    client: "Murilo Tavares",
    service: "Combo Signature",
    barber: "Caio Teixeira",
    time: "17:00",
    endTime: "17:50",
    status: "Confirmado",
    room: "Cadeira 03"
  },
  {
    id: "apt-22",
    client: "Sérgio Antunes",
    service: "Barba Executiva",
    barber: "Mateus Lima",
    time: "18:00",
    endTime: "18:30",
    status: "Confirmado",
    room: "Cadeira 02"
  },
  {
    id: "apt-23",
    client: "Caetano Ribas",
    service: "Corte Premium",
    barber: "Caio Teixeira",
    time: "18:30",
    endTime: "19:10",
    status: "Confirmado",
    room: "Cadeira 03"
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
    durationMinutes: 40,
    price: 95,
    demand: "Alta",
    description: "Consultoria rápida, corte técnico e finalização com styling limpo."
  },
  {
    name: "Barba Executiva",
    category: "Barba",
    durationMinutes: 30,
    price: 65,
    demand: "Média",
    description: "Desenho de barba, toalha quente e acabamento de navalha."
  },
  {
    name: "Combo Signature",
    category: "Combo",
    durationMinutes: 50,
    price: 140,
    demand: "Alta",
    description: "Corte de assinatura + barba executiva em um fluxo otimizado."
  },
  {
    name: "Corte + Pigmentação",
    category: "Tratamento",
    durationMinutes: 50,
    price: 165,
    demand: "Alta",
    description: "Correção de fios brancos com resultado discreto e natural."
  },
  {
    name: "Spa Facial Rápido",
    category: "Tratamento",
    durationMinutes: 25,
    price: 75,
    demand: "Baixa",
    description: "Limpeza, hidratação e recuperação de pele para rotina urbana."
  },
  {
    name: "Ritual Noivo",
    category: "Experiência",
    durationMinutes: 90,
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
    description: "Cancelamento às 17:20 liberou encaixe na Cadeira 03.",
    time: "há 41 min"
  }
];
