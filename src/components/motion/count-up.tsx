"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { formatCompactCurrency, formatCurrency, formatPercent } from "@/lib/utils";

/**
 * O formato vem como string, e não como função: o componente é usado a partir
 * de Server Components, que não podem passar funções para o cliente.
 */
export type CountUpFormat = "number" | "currency" | "compactCurrency" | "percent";

type CountUpProps = {
  value: number;
  format?: CountUpFormat;
  duration?: number;
  className?: string;
};

const formatters: Record<CountUpFormat, (value: number) => string> = {
  number: (value) => Math.round(value).toLocaleString("pt-BR"),
  currency: formatCurrency,
  compactCurrency: formatCompactCurrency,
  percent: formatPercent
};

/**
 * Anima um número de 0 até o valor final quando ele entra na tela.
 * Respeita `prefers-reduced-motion`: nesse caso mostra o valor direto.
 */
export function CountUp({ value, format = "number", duration = 1.1, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setCurrent(value);
      return;
    }

    if (!inView) {
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setCurrent
    });

    return () => controls.stop();
  }, [duration, inView, reduceMotion, value]);

  return (
    <span ref={ref} className={className}>
      {formatters[format](current)}
    </span>
  );
}
