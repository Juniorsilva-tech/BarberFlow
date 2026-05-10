# BarberFlow

BarberFlow é um produto conceito para barbearias sofisticadas, desenhado como um SaaS real com landing page comercial e área interna de operação. O foco do projeto é combinar direção visual editorial, leitura operacional rápida e uma apresentação que pareça comercializável.

## Visão geral

O projeto foi construído para demonstrar como um sistema para grooming houses pode unir branding, agenda, relacionamento com clientes, portfólio de serviços e métricas em uma interface única. A landing trabalha percepção de valor; o dashboard trabalha utilidade e ritmo de uso diário.

## Features

- Landing page com hero editorial, galeria de atmosfera, pricing, depoimentos, FAQ e CTA para WhatsApp
- Dashboard SaaS com sidebar operacional, métricas, agenda do dia, atividades recentes e gráficos
- Página de agenda com linha do tempo, status, capacidade e janelas livres
- Página de clientes com busca, filtros, segmentação e versão mobile em cards
- Página de serviços com leitura comercial, categoria, duração, preço e pressão de demanda
- Loading states, estados vazios e motion sutil orientado a UX

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- Recharts
- React Hook Form
- Zod
- Componentes no padrão shadcn/ui

## Arquitetura

```text
src/
  app/         rotas App Router e layouts
  components/  UI base, layout, charts e shared
  data/        mock data centralizado
  features/    landing, dashboard, agenda, clientes e serviços
  hooks/       hooks utilitários
  lib/         helpers e formatação
  services/    camada leve para agregações mockadas
  styles/      tokens e tema
  types/       contratos de dados
```

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Decisões de UX/UI

- Visual dark com carvão, grafite e dourado queimado para manter contraste alto sem exagero de efeitos
- Tipografia display para headlines e sans limpa para UI, reforçando mistura de editorial com software
- Motion curto e discreto, usado para hierarquia e progressão visual, não como efeito central
- Dashboard com densidade maior e mobile adaptado para evitar sensação de desktop espremido
- Landing orientada a percepção comercial, evitando hero genérico, glow excessivo e glassmorphism ornamental

## Status do projeto

- Build de produção passando
- Lint passando
- Estrutura pronta para evolução de produto
- Sem backend real, autenticação real ou integrações externas

## Roadmap futuro

- Conectar os módulos a um backend real
- Adicionar autenticação e permissões por perfil
- Criar fluxo real de agendamento e disponibilidade
- Evoluir relatórios com filtros por período, barbeiro e serviço
- Adicionar onboarding e configurações de marca por unidade

## Aviso honesto

- O projeto usa mock data em toda a experiência
- Não há backend real, Supabase, pagamentos ou automações externas
- O formulário da landing existe para demonstrar validação e estados de envio, não submissão real
