import { LucideIcon } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon?: LucideIcon;
};

export type HeroStat = {
  label: string;
  value: string;
};

export type Feature = {
  title: string;
  description: string;
  eyebrow: string;
  /** Frase curta de prova exibida no rodapé do card. */
  proof: string;
};

export type Barber = {
  name: string;
  role: string;
  experience: string;
  focus: string;
  image: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type GalleryItem = {
  title: string;
  subtitle: string;
  image: string;
};

export type PricingTier = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type MetricCard = {
  title: string;
  value: string;
  delta: string;
  detail: string;
};

export type RevenuePoint = {
  name: string;
  revenue: number;
  appointments: number;
};

export type ServiceMixPoint = {
  name: string;
  value: number;
  fill: string;
};

export type Appointment = {
  id: string;
  client: string;
  service: string;
  barber: string;
  time: string;
  endTime: string;
  status: "Confirmado" | "Chegando" | "Em atendimento" | "Atrasado";
  room: string;
};

export type ClientProfile = {
  id: string;
  name: string;
  tag: string;
  initials: string;
  status: "VIP" | "Recorrente" | "Novo" | "Inativo";
  lastVisit: string;
  lifetimeValue: number;
  favoriteService: string;
  phone: string;
};

export type ServiceCard = {
  name: string;
  category: string;
  durationMinutes: number;
  price: number;
  demand: string;
  description: string;
};

export type ActivityItem = {
  title: string;
  description: string;
  time: string;
};
