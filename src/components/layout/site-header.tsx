"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { marketingNav } from "@/data/navigation";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-background/85 backdrop-blur-xl">
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {marketingNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <Link href="/dashboard">
            <Button variant="secondary">Ver dashboard</Button>
          </Link>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
            <Button>
              WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </a>
        </div>
        <Link href="/dashboard" className="sm:hidden">
          <Button variant="secondary" size="sm">
            Produto
          </Button>
        </Link>
      </div>
      <div className="shell -mt-1 flex gap-2 overflow-x-auto pb-3 sm:hidden">
        {marketingNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
