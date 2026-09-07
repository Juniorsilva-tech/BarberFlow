import dynamic from "next/dynamic";
import { Activity, AlertCircle, CalendarClock, Clock3, Crown, Scissors, Sparkles, UsersRound } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { recentActivity, todayAppointments } from "@/data/mock";
import { formatDuration } from "@/domain/scheduling";
import { StaggerItem } from "@/components/motion/stagger";
import {
  businessHours,
  getBarberRanking,
  getMetricCards,
  getRevenueForecast,
  getScheduleSummary,
  getServiceRanking,
  getShiftPulse
} from "@/services/booking-service";
import { formatCompactCurrency, formatCurrency, formatPercent } from "@/lib/utils";

const RevenueChart = dynamic(
  () => import("@/components/charts/revenue-chart").then((mod) => mod.RevenueChart),
  {
    loading: () => <Skeleton className="h-[24rem] w-full rounded-[28px]" />
  }
);

const ServiceMixChart = dynamic(
  () => import("@/components/charts/service-mix-chart").then((mod) => mod.ServiceMixChart),
  {
    loading: () => <Skeleton className="h-[24rem] w-full rounded-[28px]" />
  }
);

const statusTone = {
  Confirmado: "default",
  Chegando: "gold",
  "Em atendimento": "success",
  Atrasado: "warning"
} as const;

export function DashboardPage() {
  const nextAppointments = todayAppointments.slice(0, 6);
  const summary = getScheduleSummary();
  const revenue = getRevenueForecast();
  const pulse = getShiftPulse();
  const topService = getServiceRanking()[0];
  const topBarber = getBarberRanking()[0];

  const heroTiles = [
    {
      label: "Agendamentos",
      value: String(todayAppointments.length),
      detail: `entre ${businessHours.opensAt} e ${businessHours.closesAt}`
    },
    {
      label: "Receita prevista",
      value: formatCompactCurrency(revenue.total),
      detail: "soma dos serviços do dia"
    },
    {
      label: "Ticket médio",
      value: formatCurrency(revenue.averageTicket),
      detail: "por atendimento agendado"
    },
    {
      label: "Ocupação",
      value: formatPercent(summary.occupancyRate * 100),
      detail: `${summary.barbersOnDuty} barbeiros no turno`
    }
  ];

  const rhythm = [
    { label: "Em atendimento agora", value: String(pulse.inService), icon: Clock3 },
    { label: "Chegando", value: String(pulse.arriving), icon: UsersRound },
    { label: "Cadeiras em uso", value: `${summary.chairsInUse} de ${summary.chairs}`, icon: CalendarClock },
    { label: "Duração média", value: formatDuration(summary.averageServiceMinutes), icon: Activity }
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="overflow-hidden">
          <CardContent className="space-y-6 p-5 lg:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="gold" className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                Operação ao vivo
              </Badge>
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">sexta, 10 de maio</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-balance font-display text-[2.9rem] uppercase leading-[0.92] sm:text-[3.8rem]">
                Controle o turno inteiro sem perder legibilidade.
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                O dashboard prioriza densidade útil, leitura rápida e contraste elegante para quem opera cadeira, agenda e
                recorrência o dia inteiro.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {heroTiles.map((tile, index) => (
                <StaggerItem key={tile.label} index={index} className="h-full">
                  <div className="h-full rounded-[22px] border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-primary/25">
                    <p className="text-[11px] uppercase leading-4 tracking-[0.18em] text-muted-foreground">{tile.label}</p>
                    <p className="mt-2 text-2xl font-semibold tabular-nums">{tile.value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{tile.detail}</p>
                  </div>
                </StaggerItem>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-[24px] border border-white/8 bg-white/[0.02] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Ponto de atenção</p>
                <p className="mt-2 text-lg font-semibold">
                  {pulse.late.length > 0
                    ? `${pulse.late.length} atendimento${pulse.late.length > 1 ? "s" : ""} em atraso`
                    : "Nenhum atraso no turno"}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {pulse.late.length > 0
                    ? `${pulse.late[0].client} começou às ${pulse.late[0].time} em ${pulse.late[0].room}. Segurar encaixes nessa cadeira até normalizar.`
                    : "Fluxo dentro do previsto. Dá para abrir encaixe sem comprometer a saída."}
                </p>
              </div>
              <div className="rounded-[24px] border border-primary/15 bg-primary/8 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-primary">Serviço que puxa margem</p>
                <p className="mt-2 text-lg font-semibold">{topService.service}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {topService.count} agendamentos hoje e {formatPercent(topService.share * 100)} da receita prevista do dia.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid content-start gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Ritmo do dia</CardTitle>
              <CardDescription>Capacidade e status calculados a partir da agenda.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {rhythm.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-primary/25"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs leading-4 text-muted-foreground">{item.label}</p>
                    <item.icon className="h-4 w-4 shrink-0 text-primary" />
                  </div>
                  <p className="mt-2 text-2xl font-semibold tabular-nums">{item.value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card interactive className="border-primary/12 bg-primary/8">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-primary">Barbeiro destaque</p>
                  <p className="mt-2 text-2xl font-semibold">{topBarber.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{topBarber.count} atendimentos no turno</p>
                </div>
                <div className="rounded-full border border-white/10 bg-background/60 p-3 text-primary">
                  <Crown className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Receita no turno</span>
                  <span className="tabular-nums">{formatCurrency(topBarber.revenue)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Ticket médio</span>
                  <span className="tabular-nums">{formatCurrency(topBarber.averageTicket)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Tempo em cadeira</span>
                  <span className="tabular-nums">{formatDuration(topBarber.minutes)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/[0.02]">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Ações do turno</p>
                <AlertCircle className="h-4 w-4 text-primary" />
              </div>
              <div className="rounded-[18px] border border-white/8 bg-background/50 p-3 text-sm text-muted-foreground">
                Reativar Bruno Ferraz após 18h para preencher janela de quarta.
              </div>
              <div className="rounded-[18px] border border-white/8 bg-background/50 p-3 text-sm text-muted-foreground">
                Sugerir upgrade de barba executiva para 4 clientes com ticket acima de R$ 110.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="metricas" className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {getMetricCards().map((metric) => (
          <StatCard key={metric.title} {...metric} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_410px]">
        <RevenueChart />
        <ServiceMixChart />
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Agenda de hoje</CardTitle>
            <CardDescription>
              Próximos {nextAppointments.length} de {todayAppointments.length} atendimentos, com status por cadeira.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="hidden grid-cols-[110px_minmax(0,1fr)_120px] px-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground md:grid">
              <span>Horário</span>
              <span>Cliente e serviço</span>
              <span className="text-right">Status</span>
            </div>
            {nextAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="grid gap-3 rounded-[22px] border border-white/8 bg-white/[0.02] p-4 md:grid-cols-[110px_minmax(0,1fr)_120px] md:items-center"
              >
                <div className="text-sm">
                  <p className="font-medium">{appointment.time}</p>
                  <p className="text-muted-foreground">{appointment.endTime}</p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-medium">{appointment.client}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {appointment.service} com {appointment.barber} • {appointment.room}
                  </p>
                </div>
                <div className="md:text-right">
                  <Badge variant={statusTone[appointment.status]}>{appointment.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Atividade recente</CardTitle>
              <CardDescription>Eventos operacionais com valor para decisão.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((item) => (
                <div key={item.title} className="flex gap-3 rounded-[22px] border border-white/8 bg-white/[0.02] p-4">
                  <div className="rounded-full border border-primary/15 bg-primary/8 p-2 text-primary">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <EmptyState
            icon={Sparkles}
            title="Nenhum alerta crítico aberto"
            description="A operação está dentro do planejado. Este estado vazio evita ruído e reforça clareza visual."
          />

          <Card>
            <CardHeader>
              <CardTitle>Mix com melhor saída</CardTitle>
              <CardDescription>Serviços puxando fila e margem no mesmo turno.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between rounded-[20px] border border-white/8 bg-white/[0.02] p-3">
                <div className="flex items-center gap-3">
                  <Scissors className="h-4 w-4 text-primary" />
                  <span className="text-sm">Corte Premium</span>
                </div>
                <span className="text-sm text-muted-foreground">38%</span>
              </div>
              <div className="flex items-center justify-between rounded-[20px] border border-white/8 bg-white/[0.02] p-3">
                <div className="flex items-center gap-3">
                  <Scissors className="h-4 w-4 text-primary" />
                  <span className="text-sm">Combo Signature</span>
                </div>
                <span className="text-sm text-muted-foreground">20%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
