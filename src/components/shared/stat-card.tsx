import { ArrowUpRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StatCardProps = {
  title: string;
  value: string;
  detail: string;
  delta: string;
};

export function StatCard({ title, value, detail, delta }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="gap-3 pb-2">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{title}</p>
          <div className="flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 text-xs text-emerald-300">
            <ArrowUpRight className="h-3 w-3" />
            {delta}
          </div>
        </div>
        <CardTitle className="text-[2rem] font-semibold leading-none">{value}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm leading-6 text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}
