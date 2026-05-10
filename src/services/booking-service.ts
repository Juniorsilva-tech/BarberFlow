import { clients, services, todayAppointments } from "@/data/mock";

export function getDashboardSnapshot() {
  return {
    appointmentsToday: todayAppointments.length,
    activeClients: clients.filter((client) => client.status !== "Inativo").length,
    premiumServices: services.filter((service) => service.price >= 120).length
  };
}

export function getOpenSlots() {
  return ["13:10", "15:30", "17:20"];
}
