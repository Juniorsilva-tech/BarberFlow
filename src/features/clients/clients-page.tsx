"use client";

import { useDeferredValue, useState } from "react";
import { Filter, Search } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { clients } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";

const filters = ["Todos", "VIP", "Recorrente", "Novo", "Inativo"] as const;

const statusTone = {
  VIP: "gold",
  Recorrente: "success",
  Novo: "default",
  Inativo: "warning"
} as const;

export function ClientsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const deferredQuery = useDeferredValue(query);

  const filteredClients = clients.filter((client) => {
    const matchesQuery =
      client.name.toLowerCase().includes(deferredQuery.toLowerCase()) ||
      client.favoriteService.toLowerCase().includes(deferredQuery.toLowerCase());
    const matchesFilter = filter === "Todos" || client.status === filter;

    return matchesQuery && matchesFilter;
  });

  return (
    <div className="space-y-4 sm:space-y-5">
      <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader>
            <Badge variant="gold" className="w-fit">
              Clientes
            </Badge>
            <CardTitle className="text-[3rem] font-display uppercase leading-none sm:text-4xl">Relacionamento tratado como sistema</CardTitle>
            <CardDescription>Busca, filtros, status e valor por cliente em uma tabela leve e clara.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar por nome ou serviço favorito"
                className="pl-11"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    filter === item
                      ? "border-primary/20 bg-primary/10 text-foreground"
                      : "border-white/8 bg-white/[0.02] text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Segmentação</CardTitle>
            <CardDescription>Leitura rápida de valor e comportamento.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Clientes VIP</p>
                <Filter className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-semibold">12</p>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-sm text-muted-foreground">Retorno em 30 dias</p>
              <p className="mt-2 text-2xl font-semibold">74%</p>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <p className="text-sm text-muted-foreground">Ticket recorrente</p>
              <p className="mt-2 text-2xl font-semibold">R$ 136</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Base de clientes</CardTitle>
          <CardDescription>
            {filteredClients.length} de {clients.length} clientes em exibição, filtrados por nome ou serviço favorito.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-3 md:hidden">
            {filteredClients.map((client) => (
              <div key={client.id} className="rounded-[22px] border border-white/8 bg-white/[0.02] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-11 w-11">
                      <AvatarFallback>{client.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.tag}</p>
                    </div>
                  </div>
                  <Badge variant={statusTone[client.status]}>{client.status}</Badge>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Serviço</p>
                    <p className="mt-1">{client.favoriteService}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">LTV</p>
                    <p className="mt-1">{formatCurrency(client.lifetimeValue)}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Última visita</p>
                    <p className="mt-1 text-muted-foreground">{client.lastVisit}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Contato</p>
                    <p className="mt-1 text-muted-foreground">{client.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Serviço favorito</TableHead>
                  <TableHead>Última visita</TableHead>
                  <TableHead>LTV</TableHead>
                  <TableHead>Contato</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-11 w-11">
                          <AvatarFallback>{client.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{client.name}</p>
                          <p className="text-sm text-muted-foreground">{client.tag}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusTone[client.status]}>{client.status}</Badge>
                    </TableCell>
                    <TableCell>{client.favoriteService}</TableCell>
                    <TableCell className="text-muted-foreground">{client.lastVisit}</TableCell>
                    <TableCell>{formatCurrency(client.lifetimeValue)}</TableCell>
                    <TableCell className="text-muted-foreground">{client.phone}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
