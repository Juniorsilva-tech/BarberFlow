import dynamic from "next/dynamic";
import { Activity, AlertCircle, CalendarClock, Clock3, Crown, Scissors, Sparkles, UsersRound } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { recentActivity, todayAppointments } from "@/data/mock";
import { getMetricCards } from "@/services/booking-service";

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

  return (
    <div className="space-y-4 sm:space-y-5">
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="overflow-hidden">
          <CardContent className="grid gap-6 p-5 lg:grid-cols-[1.2fr_0.8fr] lg:p-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="gold">Operação ao vivo</Badge>
                <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">sexta, 10 de maio</span>
              </div>
              <div className="space-y-3">
                <h1 className="text-balance font-display text-[3.35rem] uppercase leading-[0.9] sm:text-[4.2rem]">
                  Controle o turno inteiro sem perder legibilidade.
                </h1>
                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  O dashboard prioriza densidade útil, leitura rápida e contraste elegante para quem opera cadeira, agenda e
                  recorrência o dia inteiro.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-4">
                <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Hoje</p>
                  <p className="mt-2 text-2xl font-semibold">26 agendamentos</p>
                </div>
                <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Margem</p>
                  <p className="mt-2 text-2xl font-semibold">41%</p>
                </div>
                <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Retorno 30d</p>
                  <p className="mt-2 text-2xl font-semibold">74%</p>
                </div>
                <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Upsell</p>
                  <p className="mt-2 text-2xl font-semibold">29%</p>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-[24px] border border-white/8 bg-white/[0.02] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Ponto de atenção</p>
                  <p className="mt-2 text-lg font-semibold">Noite com ocupação acima de 90%</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Se abrir encaixe, faça em Chair 03 entre 17:20 e 18:00 para preservar o fluxo de saída.
                  </p>
                </div>
                <div className="rounded-[24px] border border-primary/15 bg-primary/8 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-primary">Serviço que puxa margem</p>
                  <p className="mt-2 text-lg font-semibold">Combo Signature + pigmentação</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    A combinação responde por 18% da receita do dia e concentra retorno acima da média.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[26px] border border-primary/12 bg-primary/8 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-primary">Barbeiro destaque</p>
                    <p className="mt-2 text-2xl font-semibold">Rafael Costa</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-background/60 p-3 text-primary">
                    <Crown className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Recorrência</span>
                    <span>81%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Ticket médio</span>
                    <span>R$ 146</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Taxa de upgrade</span>
                    <span>29%</span>
                  </div>
                </div>
              </div>

              <Card className="bg-white/[0.02] shadow-none">
                <CardContent className="space-y-3 p-4">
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
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Ritmo do dia</CardTitle>
            <CardDescription>Tempo, capacidade e encaixes em leitura curta.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Próximo encaixe</p>
                  <p className="mt-1 text-2xl font-semibold">17:20</p>
                </div>
                <Clock3 className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Clientes no salão</p>
                  <p className="mt-1 text-2xl font-semibold">7</p>
                </div>
                <UsersRound className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Check-ins concluídos</p>
                  <p className="mt-1 text-2xl font-semibold">18</p>
                </div>
                <CalendarClock className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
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
