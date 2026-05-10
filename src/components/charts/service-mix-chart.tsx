"use client";

import { PieChart as PieIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { serviceMix } from "@/data/mock";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ServiceMixChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Mix de serviços</CardTitle>
            <CardDescription>O que mais move receita e frequência de retorno.</CardDescription>
          </div>
          <div className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-primary">
            <PieIcon className="h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-center">
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={serviceMix}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={88}
                paddingAngle={4}
                strokeWidth={0}
              >
                {serviceMix.map((item) => (
                  <Cell key={item.name} fill={item.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(26, 24, 22, 0.95)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 18
                }}
                formatter={(value: number) => [`${value}%`, "Participação"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          {serviceMix.map((item) => (
            <div key={item.name} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.fill }} />
                <p className="text-sm text-foreground">{item.name}</p>
              </div>
              <p className="text-sm text-muted-foreground">{item.value}%</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
