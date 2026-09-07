"use client";

import { motion, useReducedMotion } from "framer-motion";

import { formatDuration, parseTime } from "@/domain/scheduling";
import { businessHours, getBarberRanking } from "@/services/booking-service";
import { formatPercent } from "@/lib/utils";
import type { Appointment } from "@/types";

/** Carga de cada barbeiro no expediente, em minutos ocupados sobre minutos disponíveis. */
export function BarberLoad({ appointments }: { appointments: Appointment[] }) {
  const reduceMotion = useReducedMotion();
  const openMinutes = parseTime(businessHours.closesAt) - parseTime(businessHours.opensAt);
  const ranking = [...getBarberRanking(appointments)].sort((a, b) => b.minutes - a.minutes);

  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Carga por barbeiro</p>
      {ranking.map((barber) => {
        const load = Math.min(1, barber.minutes / openMinutes);

        return (
          <div key={barber.name} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{barber.name}</span>
              <span className="tabular-nums text-muted-foreground">
                {formatDuration(barber.minutes)} · {formatPercent(load * 100)}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full bg-primary/70"
                initial={reduceMotion ? false : { width: 0 }}
                animate={{ width: `${load * 100}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
