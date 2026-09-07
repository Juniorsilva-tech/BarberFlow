import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  title: string;
  value: string;
  detail: string;
  delta: string;
};

/** Considera negativo qualquer delta que comece com "-" (ex.: "-3,2%"). */
function isNegative(delta: string) {
  return delta.trim().startsWith("-");
}

export function StatCard({ title, value, detail, delta }: StatCardProps) {
  const negative = isNegative(delta);
  const numeric = /\d/.test(delta);
  const Icon = negative ? ArrowDownRight : ArrowUpRight;

  return (
    <Card interactive className="h-full">
      <CardHeader className="gap-3 pb-2">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs uppercase leading-4 tracking-[0.18em] text-muted-foreground">{title}</p>
          <div
            className={cn(
              "flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-xs",
              !numeric
                ? "border-white/10 bg-white/[0.04] text-muted-foreground"
                : negative
                  ? "border-rose-500/20 bg-rose-500/10 text-rose-300"
                  : "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
            )}
          >
            {numeric ? <Icon className="h-3 w-3" /> : null}
            {delta}
          </div>
        </div>
        <CardTitle className="text-[2rem] font-semibold leading-none tabular-nums">{value}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm leading-6 text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}
