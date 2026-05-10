"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import { appNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      <div className="shell grid min-h-screen gap-4 py-3 lg:grid-cols-[268px_minmax(0,1fr)] lg:py-4">
        <aside className="surface hidden min-h-[calc(100vh-2rem)] rounded-[30px] p-4 lg:flex lg:flex-col">
          <div className="pb-6">
            <Logo />
          </div>

          <div className="mb-5 grid grid-cols-3 gap-2">
            <div className="rounded-[20px] border border-white/8 bg-white/[0.03] p-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Hoje</p>
              <p className="mt-2 text-lg font-semibold">26</p>
            </div>
            <div className="rounded-[20px] border border-white/8 bg-white/[0.03] p-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">LTV</p>
              <p className="mt-2 text-lg font-semibold">136</p>
            </div>
            <div className="rounded-[20px] border border-white/8 bg-white/[0.03] p-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">No-show</p>
              <p className="mt-2 text-lg font-semibold">3%</p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {appNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all",
                    active
                      ? "border-primary/20 bg-primary/12 text-foreground shadow-line"
                      : "border-transparent text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                  )}
                >
                  {Icon ? <Icon className="h-4 w-4" /> : null}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-[26px] border border-primary/15 bg-primary/8 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-primary">Leitura do turno</p>
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-3 text-base font-semibold">18 cortes confirmados e 3 encaixes possíveis</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Sexta segue como o pico de margem. Vale abrir um slot às 17:20 para capturar demanda de última hora.
            </p>
          </div>
        </aside>

        <div className="flex min-h-screen flex-col gap-4">
          <header className="surface rounded-[24px] px-4 py-4 sm:px-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="lg:hidden">
                  <Logo className="scale-90" />
                </div>
                <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground md:flex lg:hidden">
                  <Search className="h-4 w-4" />
                  Buscar cliente, horário ou serviço
                </div>
              </div>

              <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground lg:flex">
                <Search className="h-4 w-4" />
                Operação de hoje com agenda, clientes e serviços em tempo real
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
                  Hoje às 09:12
                </Button>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted-foreground sm:h-11 sm:w-11"
                >
                  <Bell className="h-4 w-4" />
                </button>
                <Avatar>
                  <AvatarFallback>RC</AvatarFallback>
                </Avatar>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground md:hidden">
              <Search className="h-4 w-4" />
              Buscar cliente, horário ou serviço
            </div>

            <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {appNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex min-w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors",
                      active
                        ? "border-primary/20 bg-primary/12 text-foreground"
                        : "border-white/10 bg-white/[0.03] text-muted-foreground"
                    )}
                  >
                    {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </header>

          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
