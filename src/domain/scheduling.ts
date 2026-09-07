/**
 * Regras de agendamento da barbearia.
 *
 * Este módulo é puro: não importa React, Next ou os dados simulados.
 * Recebe dados, devolve dados. É o que permite testar as regras sem
 * renderizar nada e trocar a origem dos dados (mock hoje, API depois)
 * sem tocar na lógica.
 */

export const MINUTES_IN_DAY = 24 * 60;

export type TimeRange = {
  start: number;
  end: number;
};

export type BusinessHours = {
  opensAt: string;
  closesAt: string;
};

export type ScheduledSlot = {
  id: string;
  barber: string;
  room: string;
  time: string;
  endTime: string;
};

export const defaultBusinessHours: BusinessHours = {
  opensAt: "09:00",
  closesAt: "20:00"
};

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Converte "14:20" em minutos desde a meia-noite (860). */
export function parseTime(value: string): number {
  const match = TIME_PATTERN.exec(value.trim());

  if (!match) {
    throw new RangeError(`Horário inválido: "${value}". Use o formato HH:MM.`);
  }

  return Number(match[1]) * 60 + Number(match[2]);
}

/** Converte minutos desde a meia-noite em "14:20". */
export function formatTime(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes < 0 || minutes > MINUTES_IN_DAY) {
    throw new RangeError(`Minuto fora do dia: ${minutes}.`);
  }

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

/** Formata duração em minutos para leitura ("50 min", "1h 30"). */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return rest === 0 ? `${hours}h` : `${hours}h${String(rest).padStart(2, "0")}`;
}

export function toRange(slot: Pick<ScheduledSlot, "time" | "endTime">): TimeRange {
  const start = parseTime(slot.time);
  const end = parseTime(slot.endTime);

  if (end <= start) {
    throw new RangeError(`Intervalo inválido: ${slot.time}–${slot.endTime}.`);
  }

  return { start, end };
}

/**
 * Sobreposição de intervalos semiabertos: [start, end).
 * Um atendimento que termina 10:00 não conflita com outro que começa 10:00.
 */
export function rangesOverlap(a: TimeRange, b: TimeRange): boolean {
  return a.start < b.end && b.start < a.end;
}

export function duration(range: TimeRange): number {
  return range.end - range.start;
}

export type ConflictResource = "barber" | "room";

export type ScheduleConflict = {
  resource: ConflictResource;
  value: string;
  appointments: [string, string];
};

/**
 * Encontra choques reais na agenda: mesmo barbeiro ou mesma cadeira
 * ocupados ao mesmo tempo. Retorna os pares em ordem de horário.
 */
export function findConflicts(slots: ScheduledSlot[]): ScheduleConflict[] {
  const ordered = [...slots].sort((a, b) => parseTime(a.time) - parseTime(b.time));
  const conflicts: ScheduleConflict[] = [];

  for (let i = 0; i < ordered.length; i += 1) {
    for (let j = i + 1; j < ordered.length; j += 1) {
      const current = ordered[i];
      const next = ordered[j];

      if (!rangesOverlap(toRange(current), toRange(next))) {
        continue;
      }

      const resources: ConflictResource[] = [];

      if (current.barber === next.barber) {
        resources.push("barber");
      }

      if (current.room === next.room) {
        resources.push("room");
      }

      for (const resource of resources) {
        conflicts.push({
          resource,
          value: resource === "barber" ? current.barber : current.room,
          appointments: [current.id, next.id]
        });
      }
    }
  }

  return conflicts;
}

export type AvailabilityOptions = {
  slots: ScheduledSlot[];
  durationMinutes: number;
  businessHours?: BusinessHours;
  /** Filtra a ocupação por barbeiro (capacidade 1). */
  barber?: string;
  /** Filtra a ocupação por cadeira (capacidade 1). */
  room?: string;
  /** Atendimentos simultâneos possíveis quando não há filtro de recurso. */
  capacity?: number;
  /** Passo da grade de horários sugeridos. */
  stepMinutes?: number;
  /** Intervalo de limpeza exigido antes e depois de cada atendimento. */
  bufferMinutes?: number;
  /** Ignora janelas que já passaram, no formato HH:MM. */
  after?: string;
  limit?: number;
};

function busyRanges(options: AvailabilityOptions): TimeRange[] {
  const { slots, barber, room, bufferMinutes = 0 } = options;

  return slots
    .filter((slot) => (barber ? slot.barber === barber : true))
    .filter((slot) => (room ? slot.room === room : true))
    .map((slot) => {
      const range = toRange(slot);

      return {
        start: range.start - bufferMinutes,
        end: range.end + bufferMinutes
      };
    });
}

/** Quantos atendimentos ocupam a janela informada. */
export function countOverlapping(ranges: TimeRange[], candidate: TimeRange): number {
  return ranges.filter((range) => rangesOverlap(range, candidate)).length;
}

/**
 * Calcula as janelas livres reais para um atendimento de `durationMinutes`.
 *
 * Sem filtro de barbeiro ou cadeira a capacidade padrão é o número de
 * cadeiras distintas já usadas no dia — a janela só é livre se ainda
 * houver cadeira sobrando nela.
 */
export function findAvailableSlots(options: AvailabilityOptions): string[] {
  const {
    durationMinutes,
    businessHours = defaultBusinessHours,
    stepMinutes = 10,
    after,
    limit
  } = options;

  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0) {
    throw new RangeError(`Duração inválida: ${durationMinutes}.`);
  }

  if (stepMinutes <= 0) {
    throw new RangeError(`Passo inválido: ${stepMinutes}.`);
  }

  const opensAt = parseTime(businessHours.opensAt);
  const closesAt = parseTime(businessHours.closesAt);

  if (closesAt <= opensAt) {
    throw new RangeError("Horário de funcionamento inválido.");
  }

  const singleResource = Boolean(options.barber ?? options.room);
  const ranges = busyRanges(options);
  const capacity = singleResource ? 1 : (options.capacity ?? Math.max(1, countRooms(options.slots)));

  const floor = after ? Math.max(opensAt, parseTime(after)) : opensAt;
  const firstStart = Math.ceil((floor - opensAt) / stepMinutes) * stepMinutes + opensAt;
  const available: string[] = [];

  for (let start = firstStart; start + durationMinutes <= closesAt; start += stepMinutes) {
    const candidate = { start, end: start + durationMinutes };

    if (countOverlapping(ranges, candidate) < capacity) {
      available.push(formatTime(start));

      if (limit && available.length >= limit) {
        break;
      }
    }
  }

  return available;
}

function countRooms(slots: ScheduledSlot[]): number {
  return new Set(slots.map((slot) => slot.room)).size;
}

export type BookingRequest = {
  time: string;
  durationMinutes: number;
  barber: string;
  room: string;
};

export type BookingIssue =
  | { code: "invalid-time"; message: string }
  | { code: "invalid-duration"; message: string }
  | { code: "outside-business-hours"; message: string }
  | { code: "barber-busy"; message: string; conflictsWith: string }
  | { code: "room-busy"; message: string; conflictsWith: string };

export type BookingValidation =
  | { ok: true; range: TimeRange; endTime: string }
  | { ok: false; issues: BookingIssue[] };

/**
 * Valida um encaixe antes de gravar: horário legível, dentro do
 * expediente e sem sobrepor o mesmo barbeiro ou a mesma cadeira.
 */
export function validateBooking(
  request: BookingRequest,
  slots: ScheduledSlot[],
  businessHours: BusinessHours = defaultBusinessHours
): BookingValidation {
  const issues: BookingIssue[] = [];
  let start: number | null = null;

  try {
    start = parseTime(request.time);
  } catch {
    issues.push({ code: "invalid-time", message: `Horário inválido: "${request.time}". Use o formato HH:MM.` });
  }

  if (!Number.isInteger(request.durationMinutes) || request.durationMinutes <= 0) {
    issues.push({
      code: "invalid-duration",
      message: "A duração precisa ser um número de minutos acima de zero."
    });
  }

  if (start === null || issues.length > 0) {
    return { ok: false, issues };
  }

  const range: TimeRange = { start, end: start + request.durationMinutes };
  const opensAt = parseTime(businessHours.opensAt);
  const closesAt = parseTime(businessHours.closesAt);

  if (range.start < opensAt || range.end > closesAt) {
    issues.push({
      code: "outside-business-hours",
      message: `A barbearia só atende das ${businessHours.opensAt} às ${businessHours.closesAt}.`
    });
  }

  for (const slot of slots) {
    if (!rangesOverlap(toRange(slot), range)) {
      continue;
    }

    if (slot.barber === request.barber) {
      issues.push({
        code: "barber-busy",
        message: `${request.barber} já tem cliente das ${slot.time} às ${slot.endTime}.`,
        conflictsWith: slot.id
      });
    }

    if (slot.room === request.room) {
      issues.push({
        code: "room-busy",
        message: `A ${request.room} está ocupada das ${slot.time} às ${slot.endTime}.`,
        conflictsWith: slot.id
      });
    }
  }

  if (issues.length > 0) {
    return { ok: false, issues };
  }

  return { ok: true, range, endTime: formatTime(range.end) };
}

export type OccupancyOptions = {
  businessHours?: BusinessHours;
  capacity?: number;
};

/** Ocupação da agenda em 0–1: minutos vendidos sobre minutos disponíveis. */
export function getOccupancyRate(slots: ScheduledSlot[], options: OccupancyOptions = {}): number {
  const { businessHours = defaultBusinessHours } = options;
  const capacity = options.capacity ?? countRooms(slots);

  if (slots.length === 0 || capacity === 0) {
    return 0;
  }

  const openMinutes = parseTime(businessHours.closesAt) - parseTime(businessHours.opensAt);
  const bookedMinutes = slots.reduce((total, slot) => total + duration(toRange(slot)), 0);

  return Math.min(1, bookedMinutes / (openMinutes * capacity));
}

/** Duração média dos atendimentos do dia, em minutos inteiros. */
export function getAverageServiceMinutes(slots: ScheduledSlot[]): number {
  if (slots.length === 0) {
    return 0;
  }

  const total = slots.reduce((sum, slot) => sum + duration(toRange(slot)), 0);

  return Math.round(total / slots.length);
}

/** Cadeiras distintas com atendimento no dia. */
export function getRoomsInUse(slots: ScheduledSlot[]): number {
  return countRooms(slots);
}
