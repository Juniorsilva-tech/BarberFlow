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

type FieldErrors = {
  client?: string;
  time?: string;
};

const rooms = getRooms();

export function QuickBookingForm({ appointments, barbers, onBook }: QuickBookingFormProps) {
  const fieldId = useId();
  const [client, setClient] = useState("");
  const [service, setService] = useState(services[0].name);
  const [barber, setBarber] = useState(barbers[0]);
  const [room, setRoom] = useState(rooms[0]);
  const [time, setTime] = useState("");
  // Erro de campo fica junto do campo; conflito de agenda vai para o bloco
  // final, porque depende de barbeiro, cadeira e horário ao mesmo tempo.
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [conflicts, setConflicts] = useState<string[]>([]);
  const [success, setSuccess] = useState<string | null>(null);

  const durationMinutes = getServiceDuration(service);

  // As sugestões saem das regras de agenda: expediente, duração do serviço
  // e horários já ocupados pelo barbeiro escolhido.
  const suggestions = useMemo(
    () => getOpenSlots({ appointments, durationMinutes, barber, limit: 6 }),
    [appointments, durationMinutes, barber]
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(null);

    const errors: FieldErrors = {};

    if (client.trim().length < 3) {
      errors.client = "Escreva o nome do cliente, com pelo menos 3 letras.";
    }

    if (!time) {
      errors.time = "Escolha um horário ou toque em um dos horários livres acima.";
    }

    if (errors.client || errors.time) {
      setFieldErrors(errors);
      setConflicts([]);
      return;
    }

    const result = checkBooking({ time, durationMinutes, barber, room }, appointments);

    if (!result.ok) {
      setFieldErrors({});
      setConflicts(result.issues.map((issue) => issue.message));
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

    setFieldErrors({});
    setConflicts([]);
    setSuccess(`${client.trim()} marcado das ${time} às ${result.endTime} na ${room}, com ${barber}.`);
    setClient("");
    setTime("");
  }

  return (
    <Card>
      <CardHeader>
        <Badge variant="gold" className="w-fit">
          Encaixe
        </Badge>
        <CardTitle>Encaixar cliente</CardTitle>
        <CardDescription>
          Atendemos das {businessHours.opensAt} às {businessHours.closesAt}. O mesmo barbeiro e a mesma cadeira não podem
          receber dois clientes ao mesmo tempo — o sistema recusa e diz o porquê.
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
                aria-invalid={fieldErrors.client ? true : undefined}
                aria-describedby={fieldErrors.client ? `${fieldId}-client-erro` : undefined}
              />
              {fieldErrors.client ? (
                <p id={`${fieldId}-client-erro`} className="text-xs text-rose-300">
                  {fieldErrors.client}
                </p>
              ) : null}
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
              Horários livres para {formatDuration(durationMinutes)}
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
                {barber} não tem mais janela desse tamanho hoje. Escolha outro barbeiro ou um serviço mais curto.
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
                aria-invalid={fieldErrors.time ? true : undefined}
                aria-describedby={fieldErrors.time ? `${fieldId}-time-erro` : undefined}
              />
              {fieldErrors.time ? (
                <p id={`${fieldId}-time-erro`} className="text-xs text-rose-300">
                  {fieldErrors.time}
                </p>
              ) : null}
            </div>
            <Button type="submit" className="w-full sm:w-auto">
              <CalendarPlus className="h-4 w-4" />
              Confirmar horário
            </Button>
          </div>

          {conflicts.length > 0 ? (
            <div role="alert" className="rounded-[22px] border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-200">
              <p className="flex items-center gap-2 font-medium">
                <CircleAlert className="h-4 w-4" />
                Não dá para marcar assim
              </p>
              <ul className="mt-2 space-y-1 pl-6 [list-style:disc]">
                {conflicts.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {success ? (
            <p
              role="status"
              className="flex items-center gap-2 rounded-[22px] border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-200"
            >
              <Sparkles className="h-4 w-4" />
              {success}
            </p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
