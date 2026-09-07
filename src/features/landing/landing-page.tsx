import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  MessageCircleMore,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users2
} from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { Logo } from "@/components/shared/logo";
import { SectionHeading } from "@/components/shared/section-heading";
import { barbers, faqItems, gallery, heroStats, platformFeatures, pricingTiers, testimonials, todayAppointments } from "@/data/mock";
import { getDashboardSnapshot, getScheduleSummary } from "@/services/booking-service";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CountUp } from "@/components/motion/count-up";
import { cn } from "@/lib/utils";

import { LeadForm } from "./lead-form";

export function LandingPage() {
  const snapshot = getDashboardSnapshot();
  const scheduleSummary = getScheduleSummary();
  const heroBarber = barbers[0];
  const nextAppointments = todayAppointments.slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      <SiteHeader />

      <main>
        <section className="relative shell py-10 sm:py-14 lg:py-20">
          <div className="aurora" aria-hidden />
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] xl:items-start">
            <FadeIn className="space-y-7">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="gold">Projeto de demonstração</Badge>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  agenda, clientes e faturamento na mesma tela
                </div>
              </div>

              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Para barbearias com mais de uma cadeira</p>
                <h1 className="max-w-4xl font-display text-[4.2rem] uppercase leading-[0.88] sm:text-[5.6rem] lg:text-[7.1rem]">
                  Agenda cheia sem dois clientes na mesma cadeira.
                </h1>
                <p className="max-w-2xl text-balance text-base leading-8 text-muted-foreground sm:text-lg lg:text-[1.15rem]">
                  O BarberFlow calcula as janelas livres de cada barbeiro, recusa encaixe que conflita com outro atendimento
                  e mostra ocupação, receita prevista e ticket médio do dia a partir da própria agenda.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
                  <Button size="lg" className="w-full sm:w-auto">
                    Falar no WhatsApp
                    <MessageCircleMore className="h-4 w-4" />
                  </Button>
                </a>
                <Link href="/dashboard">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    Ver o dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              <Card className="overflow-hidden bg-white/[0.02]">
                <CardContent className="space-y-3 p-4 sm:p-5">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {heroStats.map((stat, index) => (
                      <FadeIn key={stat.label} delay={0.05 * index}>
                        <div className="h-full rounded-[22px] border border-white/8 bg-background/40 p-4 transition-colors hover:border-primary/25">
                          <p className="text-[11px] uppercase leading-4 tracking-[0.18em] text-muted-foreground">{stat.label}</p>
                          <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
                        </div>
                      </FadeIn>
                    ))}
                  </div>
                  <div className="rounded-[22px] border border-primary/15 bg-primary/8 p-4">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-primary">Destaque da semana</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Sexta é o dia de maior ticket. À noite, a combinação de corte e barba puxa a margem para cima.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.08} className="grid gap-4 sm:grid-cols-[0.78fr_1fr]">
              <div className="order-2 grid gap-4 sm:order-1">
                <Card className="overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">Resumo de hoje</CardTitle>
                        <CardDescription>Como o dia está agora.</CardDescription>
                      </div>
                      <div className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-primary">
                        <Sparkles className="h-4 w-4" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.02] p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Atendimentos no dia</p>
                      <CountUp value={snapshot.appointmentsToday} className="mt-2 block text-3xl font-semibold" />
                    </div>
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.02] p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Ocupação da agenda</p>
                      <CountUp
                        value={Math.round(scheduleSummary.occupancyRate * 100)}
                        format="percent"
                        className="mt-2 block text-3xl font-semibold"
                      />
                    </div>
                    <div className="rounded-[22px] border border-primary/15 bg-primary/8 p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-primary">Receita prevista do mês</p>
                      <CountUp value={48200} format="compactCurrency" className="mt-2 block text-3xl font-semibold" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden">
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-primary">
                        <Quote className="h-4 w-4" />
                      </div>
                      <p className="text-sm leading-6 text-muted-foreground">
                        &quot;Parei de descobrir horário furado quando o cliente já estava na porta.&quot;
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">Henrique Prado</p>
                      <p className="text-sm text-muted-foreground">Northline Barber Club · personagem fictício</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="order-1 overflow-hidden p-3 sm:order-2">
                <div className="relative h-[24rem] overflow-hidden rounded-[28px] bg-gradient-to-br from-primary/15 via-white/[0.04] to-transparent sm:h-[30rem]">
                  <Image
                    src={heroBarber.image}
                    alt={heroBarber.name}
                    fill
                    priority
                    sizes="(min-width: 1280px) 32rem, (min-width: 640px) 55vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 space-y-4 p-5">
                    <div className="flex items-center gap-2">
                      <Badge variant="gold">Cadeira 01</Badge>
                      <Badge variant="default">Barbeiro-chefe</Badge>
                    </div>
                    <div>
                      <p className="text-3xl font-semibold">{heroBarber.name}</p>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-200">{heroBarber.focus}</p>
                    </div>
                    <div className="grid gap-3 rounded-[24px] border border-white/10 bg-background/70 p-4 backdrop-blur-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CalendarClock className="h-4 w-4 text-primary" />
                          <p className="text-sm">Próximos horários</p>
                        </div>
                        <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">hoje</span>
                      </div>
                      {nextAppointments.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="grid grid-cols-[3.2rem_minmax(0,1fr)_auto] items-center gap-2 text-sm text-muted-foreground"
                        >
                          <span className="tabular-nums text-foreground">{appointment.time}</span>
                          <span className="truncate">{appointment.service}</span>
                          <span className="text-[10px] uppercase tracking-[0.14em]">
                            {appointment.room.replace("Cadeira ", "C")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </FadeIn>
          </div>
        </section>

        <section id="produto" className="shell space-y-10 py-16 sm:py-18 lg:py-20">
          <SectionHeading
            eyebrow="Produto"
            title="O que o BarberFlow resolve no dia a dia"
            description="Três coisas que travam uma barbearia com mais de uma cadeira: agenda furada, cliente que some sem ninguém perceber e decisão tomada no achismo."
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {platformFeatures.map((feature, index) => (
              <FadeIn key={feature.title} delay={index * 0.06}>
                <Card interactive className="h-full">
                  <CardHeader className="gap-3">
                    <Badge variant="default" className="w-fit">
                      {feature.eyebrow}
                    </Badge>
                    <CardTitle className="text-[1.6rem] leading-tight">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <ShieldCheck className="h-4 w-4" />
                      {feature.proof}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="barbeiros" className="shell space-y-10 py-16 sm:py-18 lg:py-20">
          <SectionHeading
            eyebrow="Equipe"
            title="Quem está na cadeira"
            description="Cada barbeiro tem especialidade, tempo de casa e agenda própria. É por barbeiro que o sistema calcula conflito e janela livre."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {barbers.map((barber, index) => (
              <FadeIn key={barber.name} delay={index * 0.06}>
                <Card interactive className="overflow-hidden p-3">
                  <div className="relative h-72 overflow-hidden rounded-[24px] sm:h-80">
                    <Image
                      src={barber.image}
                      alt={barber.name}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-3 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xl font-semibold">{barber.name}</p>
                        <p className="text-sm text-muted-foreground">{barber.role}</p>
                      </div>
                      <Badge variant="gold">{barber.experience}</Badge>
                    </div>
                    <p className="text-sm leading-6 text-muted-foreground">{barber.focus}</p>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="shell space-y-10 py-16 sm:py-18 lg:py-20">
          <SectionHeading
            eyebrow="Galeria"
            title="Como é o atendimento"
            description="Da recepção à saída do cliente, o mesmo padrão em cada cadeira."
          />
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <FadeIn className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.05fr_0.95fr]">
              <Card interactive className="relative overflow-hidden p-3 md:row-span-2">
                <div className="relative h-[25rem] overflow-hidden rounded-[26px] md:h-full md:min-h-[34rem]">
                  <Image
                    src={gallery[0].image}
                    alt={gallery[0].title}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-2xl font-semibold">{gallery[0].title}</p>
                    <p className="mt-2 max-w-md text-sm leading-6 text-zinc-200">{gallery[0].subtitle}</p>
                  </div>
                </div>
              </Card>
              {gallery.slice(1).map((item) => (
                <Card key={item.title} interactive className="overflow-hidden p-3">
                  <div className="relative h-60 overflow-hidden rounded-[24px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 28vw, 100vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                  </div>
                  <div className="space-y-2 p-4">
                    <p className="text-lg font-semibold">{item.title}</p>
                    <p className="text-sm leading-6 text-muted-foreground">{item.subtitle}</p>
                  </div>
                </Card>
              ))}
            </FadeIn>

            <FadeIn delay={0.05}>
              <Card className="h-full overflow-hidden">
                <CardHeader className="gap-4">
                  <Badge variant="gold" className="w-fit">
                    Padrão de atendimento
                  </Badge>
                  <CardTitle className="text-[1.9rem] leading-tight">
                    O cliente volta pelo atendimento. Você volta pela agenda organizada.
                  </CardTitle>
                  <CardDescription>
                    Enquanto a equipe cuida da cadeira, o sistema cuida do que costuma escapar: horário batendo, cliente
                    sumido e conta do dia.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3 rounded-[22px] border border-white/8 bg-white/[0.02] p-4">
                    <Sparkles className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-medium">Mesmo padrão em toda cadeira</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        Duração e preço de cada serviço são fixos no cadastro, então a agenda reserva sempre o mesmo tempo.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-[22px] border border-white/8 bg-white/[0.02] p-4">
                    <Users2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-medium">Conta do dia sem planilha</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        Receita prevista, ticket médio e carga de cada barbeiro saem prontos dos atendimentos marcados.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </section>

        <section className="shell space-y-10 py-16 sm:py-18 lg:py-20">
          <SectionHeading
            eyebrow="Depoimentos"
            title="O que dizem os donos"
            description="Depoimentos fictícios, escritos para ilustrar o cenário desta demonstração."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={index * 0.06}>
                <Card interactive className="h-full">
                  <CardHeader className="gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-primary">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <Star key={starIndex} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">case realista</span>
                    </div>
                    <CardDescription className="text-base leading-7 text-foreground">
                      &quot;{testimonial.quote}&quot;
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="pricing" className="shell space-y-10 py-16 sm:py-18 lg:py-20">
          <SectionHeading
            eyebrow="Planos"
            title="Planos"
            description="Valores ilustrativos deste cenário de demonstração: não há cobrança nem contratação neste projeto."
            align="center"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {pricingTiers.map((tier, index) => (
              <FadeIn key={tier.name} delay={index * 0.06}>
                <Card interactive className={cn("h-full", tier.highlighted && "border-primary/20 bg-primary/8")}>
                  <CardHeader className="gap-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{tier.name}</CardTitle>
                      {tier.highlighted ? <Badge variant="gold">Mais adotado</Badge> : null}
                    </div>
                    <p className="font-display text-5xl uppercase leading-none">{tier.price}</p>
                    <CardDescription>{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </div>
                    ))}
                    <Button className="mt-4 w-full" variant={tier.highlighted ? "default" : "secondary"}>
                      Solicitar proposta
                    </Button>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="shell grid gap-6 py-16 sm:py-18 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start lg:py-20">
          <FadeIn className="space-y-6">
            <SectionHeading
              eyebrow="CTA"
              title="Quer ver funcionando na sua barbearia?"
              description="Deixe seu contato ou chame no WhatsApp. O formulário abaixo valida os campos, mas não envia nada: é uma demonstração."
            />
            <Card className="overflow-hidden">
              <CardContent className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.06]"
                >
                  <p className="text-sm text-muted-foreground">Canal direto</p>
                  <p className="mt-2 text-xl font-semibold">WhatsApp comercial</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Resposta rápida para agendar apresentação, alinhar branding e apresentar o fluxo operacional.
                  </p>
                </a>
                <Link
                  href="/dashboard"
                  className="rounded-[24px] border border-primary/15 bg-primary/8 p-5 transition-colors hover:bg-primary/12"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-primary">Ver produto</p>
                    <ArrowUpRight className="h-4 w-4 text-primary" />
                  </div>
                  <p className="mt-2 text-xl font-semibold">Entrar no dashboard</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Veja a agenda do dia, a ficha dos clientes e os números do turno funcionando de verdade.
                  </p>
                </Link>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.08}>
            <LeadForm />
          </FadeIn>
        </section>

        <section id="faq" className="shell space-y-10 py-16 sm:py-18 lg:py-20">
          <SectionHeading
            eyebrow="FAQ"
            title="Perguntas frequentes"
            description="O que costumam perguntar sobre o estágio e o alcance deste projeto."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {faqItems.map((item, index) => (
              <FadeIn key={item.question} delay={index * 0.05}>
                <Card interactive className="h-full">
                  <CardContent className="space-y-3 p-5 sm:p-6">
                    <p className="text-lg font-semibold">{item.question}</p>
                    <p className="text-sm leading-7 text-muted-foreground">{item.answer}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8">
        <div className="shell flex flex-col gap-8 py-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              Projeto de portfólio: uma barbearia fictícia com agenda, clientes, serviços e indicadores. As regras de
              agendamento são reais e testadas; os dados são simulados.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Navegação</p>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <Link href="#produto" className="block hover:text-foreground">
                  Produto
                </Link>
                <Link href="#pricing" className="block hover:text-foreground">
                  Planos
                </Link>
                <Link href="/dashboard" className="block hover:text-foreground">
                  Dashboard
                </Link>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Contato</p>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <a href="https://wa.me/5511999999999" className="block hover:text-foreground">
                  WhatsApp
                </a>
                <span className="block">contato@barberflow.co</span>
                <span className="block">São Paulo, Brasil</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
