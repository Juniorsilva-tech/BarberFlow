# BarberFlow

**Sistema web para barbearias com landing page comercial e dashboard administrativo.**

O BarberFlow é um projeto front-end construído com **Next.js**, **TypeScript** e **Tailwind CSS** para demonstrar criação de interfaces de produto, organização de componentes, dashboard responsivo e fluxo visual próximo de uma aplicação real.

> Objetivo: mostrar capacidade prática para vagas de **Front-end React Júnior** e **Estágio em Desenvolvimento Web**, com foco em UI, componentização, formulários, dados simulados e organização de aplicação.

---

## Links

- **Repositório:** https://github.com/Juniorsilva-tech/BarberFlow

---

## Funcionalidades

### Landing page

- Hero comercial com CTA
- Seções de serviços, barbeiros, galeria, depoimentos, preços e FAQ
- Formulário com validação e estados de envio
- Layout responsivo para desktop e mobile
- Motion sutil com foco em leitura e usabilidade

### Dashboard

- Sidebar administrativa
- Métricas principais do negócio
- Agenda do dia e linha do tempo
- Clientes com busca, filtros e visualização mobile em cards
- Serviços com categoria, duração, preço e status
- Gráficos e cards de operação
- Loading states e estados vazios

---

## Stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- Framer Motion
- Recharts
- React Hook Form
- Zod
- Lucide Icons
- Componentes no padrão shadcn/ui

---

## Arquitetura

```txt
src/
  app/          rotas, layouts e páginas do App Router
  components/   componentes compartilhados de UI e layout
  data/         dados simulados centralizados
  features/     módulos por domínio: landing, dashboard, agenda, clientes, serviços
  hooks/        hooks utilitários
  lib/          helpers e formatações
  services/     camada leve para agregações de dados mockados
  styles/       tokens, tema e estilos globais
  types/        contratos de dados TypeScript
```

A divisão por `features` deixa o projeto mais fácil de manter e evoluir. A ideia é separar a interface por áreas do produto, em vez de deixar toda a lógica presa em componentes grandes.

---

## Decisões técnicas

- **Next.js App Router** para trabalhar com estrutura moderna de rotas e layouts.
- **TypeScript** para melhorar leitura dos dados e reduzir erros em componentes.
- **React Hook Form + Zod** para preparar formulários com validação mais organizada.
- **Tailwind CSS** para produtividade visual e consistência de espaçamento.
- **Framer Motion** usado com moderação, sem transformar animação no centro da aplicação.
- **Camada de dados simulados** centralizada para facilitar futura troca por Supabase/API.

---

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
npm run typecheck
```

Acesse localmente em:

```txt
http://localhost:3000
```

---

## Status atual

- Build de produção configurado
- Lint e typecheck disponíveis via scripts
- Interface principal e dashboard implementados
- Dados simulados centralizados
- Sem backend real neste momento
- Sem autenticação real neste momento

---

## Roadmap

- Conectar clientes, agenda e serviços ao Supabase
- Adicionar autenticação com Supabase Auth
- Criar rotas protegidas para o dashboard
- Implementar regras reais de conflito de horário
- Adicionar testes básicos para formulários e regras de dados
- Configurar CI com build, lint e typecheck

---

## O que este projeto demonstra

- Criação de interface com React/Next.js
- Organização de componentes e módulos
- Responsividade e adaptação mobile
- Dashboard com métricas, cards e gráficos
- Formulários com validação
- Capacidade de transformar uma ideia de negócio em aplicação web apresentável

---

## Autor

**Maurício da Conceição Silva Júnior**  
Front-end React Júnior | Estudante de ADS

- GitHub: https://github.com/Juniorsilva-tech
- Portfólio: https://mjr-forge-portfolio.vercel.app
- Email: mauriciojr07052006@gmail.com
