import { ArrowUpRight, Scissors, Timer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/data/mock";
import { formatDuration } from "@/domain/scheduling";
import { getServiceRanking } from "@/services/booking-service";
import { formatCurrency } from "@/lib/utils";

export function ServicesPage() {
  const ranking = getServiceRanking();
  const mostBooked = [...ranking].sort((a, b) => b.count - a.count)[0];
  const bestPerHour = [...services].sort(
    (a, b) => b.price / b.durationMinutes - a.price / a.durationMinutes
  )[0];

  return (
    <div className="space-y-4 sm:space-y-5">
      <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader>
            <Badge variant="gold" className="w-fit">
              Serviços
            </Badge>
            <CardTitle className="text-[3rem] font-display uppercase leading-none sm:text-4xl">Quanto cada serviço rende por hora de cadeira</CardTitle>
            <CardDescription>Duração e preço definem as janelas livres da agenda: mudar aqui muda o que cabe no dia.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Serviços ativos</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums">{services.length}</p>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Ticket mais alto</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums">
                {formatCurrency(Math.max(...services.map((service) => service.price)))}
              </p>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Duração média</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums">
                {formatDuration(
                  Math.round(services.reduce((sum, service) => sum + service.durationMinutes, 0) / services.length)
                )}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Destaques de hoje</CardTitle>
            <CardDescription>Calculado a partir dos atendimentos do dia.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-sm text-muted-foreground">Mais agendado hoje</p>
              <p className="mt-2 text-2xl font-semibold">{mostBooked.service}</p>
              <p className="mt-1 text-sm text-muted-foreground">{mostBooked.count} atendimentos no dia</p>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-sm text-muted-foreground">Maior receita por hora de cadeira</p>
              <p className="mt-2 text-2xl font-semibold">{bestPerHour.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatCurrency(Math.round((bestPerHour.price / bestPerHour.durationMinutes) * 60))} por hora ·{" "}
                {formatDuration(bestPerHour.durationMinutes)}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <Card key={service.name} interactive className="h-full">
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="default">{service.category}</Badge>
                <div className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-primary">
                  <Scissors className="h-4 w-4" />
                </div>
              </div>
              <div className="space-y-2">
                <CardTitle className="text-2xl">{service.name}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[20px] border border-white/8 bg-white/[0.02] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Duração</p>
                  <p className="mt-2 flex items-center gap-2 text-lg font-semibold">
                    <Timer className="h-4 w-4 text-primary" />
                    {formatDuration(service.durationMinutes)}
                  </p>
                </div>
                <div className="rounded-[20px] border border-white/8 bg-white/[0.02] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Valor</p>
                  <p className="mt-2 text-lg font-semibold">{formatCurrency(service.price)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-[22px] border border-primary/12 bg-primary/8 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-primary">Demanda</p>
                  <p className="mt-1 font-medium">{service.demand}</p>
                </div>
                <Button variant="ghost" size="sm">
                  Ajustar
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
