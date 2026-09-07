"use client";

import { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const schema = z.object({
  name: z.string().min(2, "Informe seu nome."),
  business: z.string().min(2, "Informe o nome da barbearia."),
  whatsapp: z.string().min(8, "Informe o WhatsApp com DDD.")
});

type LeadFormValues = z.infer<typeof schema>;

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();
  const form = useForm<LeadFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      business: "",
      whatsapp: ""
    }
  });

  const onSubmit = () => {
    startTransition(() => {
      setTimeout(() => {
        setSubmitted(true);
        form.reset({
          name: "",
          business: "",
          whatsapp: ""
        });
      }, 650);
    });
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Fale sobre a sua barbearia</CardTitle>
        <CardDescription>
          O formulário valida os campos e mostra o estado de envio, mas não manda nada: este projeto não tem servidor.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {submitted ? (
          <div className="rounded-[24px] border border-emerald-500/20 bg-emerald-500/10 p-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-300" />
              <p className="font-medium text-emerald-200">Dados validados. Em um sistema real, o contato chegaria à barbearia agora.</p>
            </div>
          </div>
        ) : null}

        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Input placeholder="Seu nome" autoComplete="name" {...form.register("name")} />
            <p className="text-xs text-rose-300">{form.formState.errors.name?.message}</p>
          </div>
          <div className="space-y-2">
            <Input placeholder="Nome da barbearia" {...form.register("business")} />
            <p className="text-xs text-rose-300">{form.formState.errors.business?.message}</p>
          </div>
          <div className="space-y-2">
            <Input placeholder="WhatsApp com DDD" inputMode="tel" autoComplete="tel" {...form.register("whatsapp")} />
            <p className="text-xs text-rose-300">{form.formState.errors.whatsapp?.message}</p>
          </div>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            Enviar contato
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
