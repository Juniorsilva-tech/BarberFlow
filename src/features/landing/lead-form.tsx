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
  whatsapp: z.string().min(8, "Informe um WhatsApp válido.")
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
        <CardTitle>Solicite uma demo curada</CardTitle>
        <CardDescription>
          Sem backend real. Este formulário demonstra validação, estados de envio e acabamento de produto.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {submitted ? (
          <div className="rounded-[24px] border border-emerald-500/20 bg-emerald-500/10 p-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-300" />
              <p className="font-medium text-emerald-200">Brief recebido. Um consultor entraria em contato em seguida.</p>
            </div>
          </div>
        ) : null}

        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Input placeholder="Seu nome" {...form.register("name")} />
            <p className="text-xs text-rose-300">{form.formState.errors.name?.message}</p>
          </div>
          <div className="space-y-2">
            <Input placeholder="Nome da barbearia" {...form.register("business")} />
            <p className="text-xs text-rose-300">{form.formState.errors.business?.message}</p>
          </div>
          <div className="space-y-2">
            <Input placeholder="WhatsApp" {...form.register("whatsapp")} />
            <p className="text-xs text-rose-300">{form.formState.errors.whatsapp?.message}</p>
          </div>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            Agendar apresentação
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
