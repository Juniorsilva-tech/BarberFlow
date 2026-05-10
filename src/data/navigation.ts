import { BarChart3, CalendarDays, LayoutDashboard, Scissors, Users2 } from "lucide-react";

import { NavItem } from "@/types";

export const marketingNav: NavItem[] = [
  { href: "#produto", label: "Produto" },
  { href: "#barbeiros", label: "Barbeiros" },
  { href: "#pricing", label: "Planos" },
  { href: "#faq", label: "FAQ" }
];

export const appNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/clientes", label: "Clientes", icon: Users2 },
  { href: "/servicos", label: "Serviços", icon: Scissors },
  { href: "/dashboard#metricas", label: "Métricas", icon: BarChart3 }
];
