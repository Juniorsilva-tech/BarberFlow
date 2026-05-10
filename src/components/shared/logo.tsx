import { Scissors } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
        <Scissors className="h-4 w-4" />
      </div>
      <div>
        <p className="font-display text-2xl uppercase leading-none tracking-[0.08em]">BarberFlow</p>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Editorial grooming ops</p>
      </div>
    </div>
  );
}
