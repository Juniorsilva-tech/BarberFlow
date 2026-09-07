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
import { formatCurrency, formatPercent } from "@/lib/utils";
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

export function getServicePrice(serviceName: string): number {
  return services.find((service) => service.name === serviceName)?.price ?? 0;
}

/** Receita prevista e ticket médio do dia, somando o preço de cada serviço agendado. */
export function getRevenueForecast(appointments: Appointment[] = todayAppointments) {
  const total = appointments.reduce((sum, appointment) => sum + getServicePrice(appointment.service), 0);

  return {
    total,
    averageTicket: appointments.length > 0 ? Math.round(total / appointments.length) : 0
  };
}

export type ServiceRankingRow = {
  service: string;
  count: number;
  revenue: number;
  share: number;
};

/** Serviços do dia ordenados por receita, com participação no faturamento. */
export function getServiceRanking(appointments: Appointment[] = todayAppointments): ServiceRankingRow[] {
  const totals = new Map<string, { count: number; revenue: number }>();

  for (const appointment of appointments) {
    const current = totals.get(appointment.service) ?? { count: 0, revenue: 0 };

    totals.set(appointment.service, {
      count: current.count + 1,
      revenue: current.revenue + getServicePrice(appointment.service)
    });
  }

  const total = [...totals.values()].reduce((sum, item) => sum + item.revenue, 0);

  return [...totals.entries()]
    .map(([service, item]) => ({
      service,
      count: item.count,
      revenue: item.revenue,
      share: total > 0 ? item.revenue / total : 0
    }))
    .sort((a, b) => b.revenue - a.revenue);
}

export type BarberRankingRow = {
  name: string;
  count: number;
  revenue: number;
  minutes: number;
  averageTicket: number;
};

/** Barbeiros do dia ordenados por receita gerada no turno. */
export function getBarberRanking(appointments: Appointment[] = todayAppointments): BarberRankingRow[] {
  const totals = new Map<string, { count: number; revenue: number; minutes: number }>();

  for (const appointment of appointments) {
    const current = totals.get(appointment.barber) ?? { count: 0, revenue: 0, minutes: 0 };

    totals.set(appointment.barber, {
      count: current.count + 1,
      revenue: current.revenue + getServicePrice(appointment.service),
      minutes: current.minutes + getServiceDuration(appointment.service)
    });
  }

  return [...totals.entries()]
    .map(([name, item]) => ({
      name,
      count: item.count,
      revenue: item.revenue,
      minutes: item.minutes,
      averageTicket: item.count > 0 ? Math.round(item.revenue / item.count) : 0
    }))
    .sort((a, b) => b.revenue - a.revenue);
}

/** Contagem de atendimentos por status, para leitura de turno. */
export function getShiftPulse(appointments: Appointment[] = todayAppointments) {
  const byStatus = (status: Appointment["status"]) =>
    appointments.filter((appointment) => appointment.status === status);

  return {
    inService: byStatus("Em atendimento").length,
    arriving: byStatus("Chegando").length,
    late: byStatus("Atrasado"),
    confirmed: byStatus("Confirmado").length
  };
}

export function getBarbers(appointments: Appointment[] = todayAppointments): string[] {
  return [...new Set(appointments.map((appointment) => appointment.barber))].sort();
}

export function getRooms(): string[] {
  return Array.from({ length: CHAIRS }, (_, index) => `Cadeira ${String(index + 1).padStart(2, "0")}`);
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

  const revenue = getRevenueForecast(appointments);

  const averageTicket: MetricCard = {
    title: "Ticket médio do dia",
    value: formatCurrency(revenue.averageTicket),
    delta: formatCurrency(revenue.total),
    detail: "receita prevista dividida pelos atendimentos de hoje"
  };

  return [metrics[0], occupancy, averageTicket, ...metrics.slice(1)];
}
