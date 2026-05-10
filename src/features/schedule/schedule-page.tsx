import { Calendar1, Clock3, MapPin, TimerReset } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { todayAppointments } from "@/data/mock";
import { getOpenSlots } from "@/services/booking-service";

const weekDays = [
  { day: "Seg", date: "05" },
  { day: "Ter", date: "06" },
  { day: "Qua", date: "07" },
  { day: "Qui", date: "08" },
  { day: "Sex", date: "09", active: true },
  { day: "Sáb", date: "10" }
];

const statusTone = {
  Confirmado: "default",
  Chegando: "gold",
  "Em atendimento": "success",
  Atrasado: "warning"
} as const;

export function SchedulePage() {
  const openSlots = getOpenSlots();

  return (
    <div className="space-y-4 sm:space-y-5">
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader>
            <Badge variant="gold" className="w-fit">
              Agenda
            </Badge>
            <CardTitle className="text-[3rem] font-display uppercase leading-none sm:text-4xl">Fluxo do dia em leitura única</CardTitle>
            <CardDescription>Horários, status e janelas livres organizados para operação sem fricção.</CardDescription>
          </CardHeader>
          <CardContent className="-mx-1 flex gap-3 overflow-x-auto px-1 sm:grid sm:grid-cols-6 sm:overflow-visible">
            {weekDays.map((item) => (
              <div
                key={item.date}
                className={`min-w-[88px] rounded-[22px] border px-4 py-4 text-center ${
                  item.active
                    ? "border-primary/20 bg-primary/10 text-foreground"
                    : "border-white/8 bg-white/[0.02] text-muted-foreground"
                }`}
              >
                <p className="text-xs uppercase tracking-[0.18em]">{item.day}</p>
                <p className="mt-3 text-2xl font-semibold">{item.date}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resumo rápido</CardTitle>
            <CardDescription>Capacidade, ocupação e timing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Cadeiras em uso</p>
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-semibold">3 de 4</p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Duração média</p>
                <Clock3 className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-semibold">43 min</p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Pontualidade</p>
                <TimerReset className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-semibold">91%</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Card>
          <CardHeader>
            <CardTitle>Linha do tempo</CardTitle>
            <CardDescription>UX limpa para leitura de sequência e status por atendimento.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="grid gap-4 rounded-[24px] border border-white/8 bg-white/[0.02] p-4 md:grid-cols-[120px_minmax(0,1fr)_120px]"
              >
                <div>
                  <p className="text-xl font-semibold">{appointment.time}</p>
                  <p className="text-sm text-muted-foreground">{appointment.endTime}</p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-medium">{appointment.client}</p>
                    <Badge variant={statusTone[appointment.status]}>{appointment.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {appointment.service} com {appointment.barber}
                  </p>
                </div>
                <div className="text-sm text-muted-foreground md:text-right">{appointment.room}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Janelas livres</CardTitle>
              <CardDescription>Horários prontos para encaixe imediato.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {openSlots.map((slot) => (
                <div
                  key={slot}
                  className="flex items-center justify-between rounded-[22px] border border-white/8 bg-white/[0.02] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <Calendar1 className="h-4 w-4 text-primary" />
                    <span>{slot}</span>
                  </div>
                  <Badge variant="gold">Encaixe</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <EmptyState
            icon={TimerReset}
            title="Lista de espera vazia"
            description="Nenhum nome aguardando encaixe no momento. Bom ponto para acionar campanha de reativação."
          />
        </div>
      </section>
    </div>
  );
}
