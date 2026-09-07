"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar1, Clock3, MapPin, TimerReset, TriangleAlert } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { todayAppointments } from "@/data/mock";
import { formatDuration, parseTime } from "@/domain/scheduling";
import { BarberLoad } from "@/features/schedule/barber-load";
import { QuickBookingForm } from "@/features/schedule/quick-booking-form";
import { getBarbers, getOpenSlots, getScheduleConflicts, getScheduleSummary } from "@/services/booking-service";
import { formatPercent } from "@/lib/utils";
import type { Appointment } from "@/types";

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

const barbers = getBarbers();

export function SchedulePage() {
  const [appointments, setAppointments] = useState<Appointment[]>(todayAppointments);
  const reduceMotion = useReducedMotion();

  const timeline = useMemo(
    () => [...appointments].sort((a, b) => parseTime(a.time) - parseTime(b.time)),
    [appointments]
  );
  const summary = useMemo(() => getScheduleSummary(appointments), [appointments]);
  // Próxima janela de 30 min de cada barbeiro, recalculada a cada encaixe.
  const nextFreeByBarber = useMemo(
    () =>
      barbers.map((barber) => ({
        barber,
        slot: getOpenSlots({ appointments, durationMinutes: 30, barber, limit: 1 })[0] ?? null
      })),
    [appointments]
  );
  const conflicts = useMemo(() => getScheduleConflicts(appointments), [appointments]);

  function handleBook(appointment: Appointment) {
    setAppointments((current) => [...current, appointment]);
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader>
            <Badge variant="gold" className="w-fit">
              Agenda
            </Badge>
            <CardTitle className="text-[3rem] font-display uppercase leading-none sm:text-4xl">Fluxo do dia em leitura única</CardTitle>
            <CardDescription>Horários, status e janelas livres organizados para operação sem fricção.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="-mx-1 flex gap-3 overflow-x-auto px-1 sm:grid sm:grid-cols-6 sm:overflow-visible">
              {weekDays.map((item) => (
                <div
                  key={item.date}
                  className={`min-w-[88px] rounded-[22px] border px-4 py-4 text-center transition-colors ${
                    item.active
                      ? "border-primary/20 bg-primary/10 text-foreground"
                      : "border-white/8 bg-white/[0.02] text-muted-foreground hover:border-primary/25"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.18em]">{item.day}</p>
                  <p className="mt-3 text-2xl font-semibold tabular-nums">{item.date}</p>
                </div>
              ))}
            </div>

            <BarberLoad appointments={appointments} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resumo rápido</CardTitle>
            <CardDescription>Números calculados a partir da agenda atual.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Cadeiras em uso</p>
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-semibold">
                {summary.chairsInUse} de {summary.chairs}
              </p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Duração média</p>
                <Clock3 className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-semibold">{formatDuration(summary.averageServiceMinutes)}</p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Ocupação do dia</p>
                <TimerReset className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-semibold">{formatPercent(summary.occupancyRate * 100)}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {conflicts.length > 0 ? (
        <div role="alert" className="rounded-[24px] border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-200">
          <p className="flex items-center gap-2 font-medium">
            <TriangleAlert className="h-4 w-4" />
            {conflicts.length} choque(s) de agenda detectado(s)
          </p>
          <ul className="mt-2 space-y-1 pl-6 [list-style:disc]">
            {conflicts.map((conflict) => (
              <li key={`${conflict.resource}-${conflict.appointments.join("-")}`}>
                {conflict.resource === "barber" ? "Barbeiro" : "Cadeira"} {conflict.value} com dois atendimentos
                sobrepostos.
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <QuickBookingForm appointments={appointments} barbers={barbers} onBook={handleBook} />

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Card>
          <CardHeader>
            <CardTitle>Linha do tempo</CardTitle>
            <CardDescription>UX limpa para leitura de sequência e status por atendimento.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <AnimatePresence initial={false}>
              {timeline.map((appointment) => (
                <motion.div
                  key={appointment.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-4 rounded-[24px] border border-white/8 bg-white/[0.02] p-4 transition-colors hover:border-primary/25 md:grid-cols-[120px_minmax(0,1fr)_120px]"
                >
                  <div>
                    <p className="text-xl font-semibold tabular-nums">{appointment.time}</p>
                    <p className="text-sm text-muted-foreground tabular-nums">{appointment.endTime}</p>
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
                </motion.div>
              ))}
            </AnimatePresence>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Janelas livres</CardTitle>
              <CardDescription>Próximo encaixe de 30 min por barbeiro.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {nextFreeByBarber.map(({ barber, slot }) => (
                <div
                  key={barber}
                  className="flex items-center justify-between rounded-[22px] border border-white/8 bg-white/[0.02] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <Calendar1 className="h-4 w-4 text-primary" />
                    <span className="text-sm">{barber}</span>
                  </div>
                  {slot ? <Badge variant="gold">{slot}</Badge> : <Badge>Lotado</Badge>}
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
