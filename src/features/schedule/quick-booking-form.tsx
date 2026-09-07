"use client";

import { type FormEvent, useId, useMemo, useState } from "react";
import { CalendarPlus, CircleAlert, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { services } from "@/data/mock";
import { formatDuration } from "@/domain/scheduling";
import { businessHours, checkBooking, getOpenSlots, getRooms, getServiceDuration } from "@/services/booking-service";
import type { Appointment } from "@/types";

type QuickBookingFormProps = {
  appointments: Appointment[];
  barbers: string[];
  onBook: (appointment: Appointment) => void;
};

type Feedback =
  | { type: "success"; message: string }
  | { type: "error"; messages: string[] }
  | null;

const rooms = getRooms();

export function QuickBookingForm({ appointments, barbers, onBook }: QuickBookingFormProps) {
  const fieldId = useId();
  const [client, setClient] = useState("");
  const [service, setService] = useState(services[0].name);
  const [barber, setBarber] = useState(barbers[0]);
  const [room, setRoom] = useState(rooms[0]);
  const [time, setTime] = useState("");
  const [feedback, setFeedback] = useState<Feedback>(null);

  const durationMinutes = getServiceDuration(service);

  // As sugestões saem das regras de agenda: expediente, duração do serviço
  // e horários já ocupados pelo barbeiro escolhido.
  const suggestions = useMemo(
    () => getOpenSlots({ appointments, durationMinutes, barber, limit: 6 }),
    [appointments, durationMinutes, barber]
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (client.trim().length < 3) {
      setFeedback({ type: "error", messages: ["Informe o nome do cliente (mínimo 3 caracteres)."] });
      return;
    }

    if (!time) {
      setFeedback({ type: "error", messages: ["Escolha um horário ou uma das janelas livres sugeridas."] });
      return;
    }

    const result = checkBooking({ time, durationMinutes, barber, room }, appointments);

    if (!result.ok) {
      setFeedback({ type: "error", messages: result.issues.map((issue) => issue.message) });
      return;
    }

    onBook({
      id: `apt-${Date.now()}`,
      client: client.trim(),
      service,
      barber,
      time,
      endTime: result.endTime,
      status: "Confirmado",
      room
    });

    setFeedback({
      type: "success",
      message: `Encaixe confirmado para ${client.trim()}: ${time} às ${result.endTime}, ${room}.`
    });
    setClient("");
    setTime("");
  }

  return (
    <Card>
      <CardHeader>
        <Badge variant="gold" className="w-fit">
          Encaixe
        </Badge>
        <CardTitle>Novo agendamento</CardTitle>
        <CardDescription>
          As janelas livres e os bloqueios saem das regras de agenda: expediente das {businessHours.opensAt} às{" "}
          {businessHours.closesAt}, sem dois atendimentos no mesmo barbeiro ou na mesma cadeira.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground" htmlFor={`${fieldId}-client`}>
                Cliente
              </label>
              <Input
                id={`${fieldId}-client`}
                value={client}
                onChange={(event) => setClient(event.target.value)}
                placeholder="Nome do cliente"
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground" htmlFor={`${fieldId}-service`}>
                Serviço
              </label>
              <Select
                id={`${fieldId}-service`}
                value={service}
                onChange={(event) => {
                  setService(event.target.value);
                  setTime("");
                }}
              >
                {services.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} · {formatDuration(item.durationMinutes)}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground" htmlFor={`${fieldId}-barber`}>
                Barbeiro
              </label>
              <Select
                id={`${fieldId}-barber`}
                value={barber}
                onChange={(event) => {
                  setBarber(event.target.value);
                  setTime("");
                }}
              >
                {barbers.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground" htmlFor={`${fieldId}-room`}>
                Cadeira
              </label>
              <Select id={`${fieldId}-room`} value={room} onChange={(event) => setRoom(event.target.value)}>
                {rooms.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Janelas livres para {formatDuration(durationMinutes)}
            </p>
            {suggestions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    aria-pressed={time === slot}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      time === slot
                        ? "border-primary/40 bg-primary/15 text-primary"
                        : "border-white/10 bg-white/[0.03] text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Sem janela livre para {barber} com essa duração. Troque o barbeiro ou reduza o serviço.
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground" htmlFor={`${fieldId}-time`}>
                Horário
              </label>
              <Input
                id={`${fieldId}-time`}
                type="time"
                step={600}
                value={time}
                onChange={(event) => setTime(event.target.value)}
              />
            </div>
            <Button type="submit" className="w-full sm:w-auto">
              <CalendarPlus className="h-4 w-4" />
              Confirmar encaixe
            </Button>
          </div>

          {feedback?.type === "error" ? (
            <div role="alert" className="rounded-[22px] border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-200">
              <p className="flex items-center gap-2 font-medium">
                <CircleAlert className="h-4 w-4" />
                Encaixe bloqueado
              </p>
              <ul className="mt-2 space-y-1 pl-6 [list-style:disc]">
                {feedback.messages.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {feedback?.type === "success" ? (
            <p
              role="status"
              className="flex items-center gap-2 rounded-[22px] border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-200"
            >
              <Sparkles className="h-4 w-4" />
              {feedback.message}
            </p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
