import { clients, metrics, services, todayAppointments } from "@/data/mock";
import {
  type BookingRequest,
  type BusinessHours,
  type ScheduleConflict,
  type ScheduledSlot,
  defaultBusinessHours,
  findAvailableSlots,
  findConflicts,
  getAverageServiceMinutes,
  getOccupancyRate,
  getRoomsInUse,
  validateBooking
} from "@/domain/scheduling";
import { formatPercent } from "@/lib/utils";
import type { Appointment, MetricCard } from "@/types";

/** Cadeiras instaladas na unidade. */
export const CHAIRS = 4;

export const businessHours: BusinessHours = defaultBusinessHours;

export function toScheduledSlots(appointments: Appointment[]): ScheduledSlot[] {
  return appointments.map(({ id, barber, room, time, endTime }) => ({
    id,
    barber,
    room,
    time,
    endTime
  }));
}

export function getServiceDuration(serviceName: string): number {
  return services.find((service) => service.name === serviceName)?.durationMinutes ?? 30;
}

export function getBarbers(appointments: Appointment[] = todayAppointments): string[] {
  return [...new Set(appointments.map((appointment) => appointment.barber))].sort();
}

export function getRooms(): string[] {
  return Array.from({ length: CHAIRS }, (_, index) => `Chair ${String(index + 1).padStart(2, "0")}`);
}

export function getDashboardSnapshot() {
  return {
    appointmentsToday: todayAppointments.length,
    activeClients: clients.filter((client) => client.status !== "Inativo").length,
    premiumServices: services.filter((service) => service.price >= 120).length
  };
}

/**
 * Atendimentos simultâneos possíveis: nunca mais que as cadeiras
 * instaladas nem que os barbeiros escalados no dia.
 */
export function getCapacity(appointments: Appointment[] = todayAppointments): number {
  return Math.max(1, Math.min(CHAIRS, getBarbers(appointments).length));
}

/** Resumo da agenda calculado a partir dos atendimentos, não fixado na mão. */
export function getScheduleSummary(appointments: Appointment[] = todayAppointments) {
  const slots = toScheduledSlots(appointments);

  return {
    chairsInUse: getRoomsInUse(slots),
    chairs: CHAIRS,
    barbersOnDuty: getBarbers(appointments).length,
    averageServiceMinutes: getAverageServiceMinutes(slots),
    occupancyRate: getOccupancyRate(slots, { businessHours, capacity: getCapacity(appointments) }),
    lateAppointments: appointments.filter((appointment) => appointment.status === "Atrasado").length
  };
}

/** Janelas livres reais para um encaixe, opcionalmente por barbeiro. */
export function getOpenSlots(options: {
  appointments?: Appointment[];
  durationMinutes?: number;
  barber?: string;
  after?: string;
  limit?: number;
} = {}) {
  const {
    appointments = todayAppointments,
    durationMinutes = 30,
    barber,
    after,
    limit = 6
  } = options;

  return findAvailableSlots({
    slots: toScheduledSlots(appointments),
    durationMinutes,
    businessHours,
    barber,
    capacity: getCapacity(appointments),
    stepMinutes: 10,
    after,
    limit
  });
}

export function getScheduleConflicts(appointments: Appointment[] = todayAppointments): ScheduleConflict[] {
  return findConflicts(toScheduledSlots(appointments));
}

export function checkBooking(request: BookingRequest, appointments: Appointment[] = todayAppointments) {
  return validateBooking(request, toScheduledSlots(appointments), businessHours);
}

/**
 * Indicadores do dashboard: os estáticos do mês mais a ocupação do dia,
 * calculada a partir dos atendimentos em vez de escrita à mão.
 */
export function getMetricCards(appointments: Appointment[] = todayAppointments): MetricCard[] {
  const summary = getScheduleSummary(appointments);

  const occupancy: MetricCard = {
    title: "Ocupação da agenda",
    value: formatPercent(summary.occupancyRate * 100),
    delta: `${summary.barbersOnDuty} barbeiros`,
    detail: `${appointments.length} atendimentos entre ${businessHours.opensAt} e ${businessHours.closesAt}`
  };

  return [metrics[0], occupancy, ...metrics.slice(1)];
}
