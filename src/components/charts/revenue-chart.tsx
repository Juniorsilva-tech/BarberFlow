"use client";

import { BarChart3 } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { revenueSeries } from "@/data/mock";
import { formatCompactCurrency } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function RevenueChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Receita semanal</CardTitle>
            <CardDescription>Fluxo consolidado por dia e densidade de atendimentos.</CardDescription>
          </div>
          <div className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-primary">
            <BarChart3 className="h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueSeries} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#B8955D" stopOpacity={0.36} />
                <stop offset="95%" stopColor="#B8955D" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis axisLine={false} dataKey="name" tickLine={false} tick={{ fill: "#A4A097", fontSize: 12 }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#A4A097", fontSize: 12 }}
              tickFormatter={(value: number) => formatCompactCurrency(value)}
            />
            <Tooltip
              cursor={{ stroke: "rgba(184,149,93,0.25)" }}
              contentStyle={{
                backgroundColor: "rgba(26, 24, 22, 0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 18
              }}
              formatter={(value: number) => [formatCompactCurrency(value), "Receita"]}
            />
            <Area
              dataKey="revenue"
              stroke="#B8955D"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#revenueFill)"
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
