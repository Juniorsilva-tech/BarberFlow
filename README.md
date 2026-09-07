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
- Layout responsivo para desktop e mobile, com menu mobile próprio
- Motion sutil com foco em leitura e usabilidade

### Dashboard

- Sidebar administrativa
- Métricas principais do negócio
- Agenda do dia e linha do tempo
- Encaixe de novo atendimento com validação de conflito em tempo real
- Clientes com busca, filtros e visualização mobile em cards
- Serviços com categoria, duração, preço e status
- Gráficos e cards de operação
- Carga por barbeiro, ranking de serviços e ritmo do turno calculados da agenda
- Loading states e estados vazios

### Escrita da interface

Toda a copy foi reescrita com uma regra: **o texto fala do problema da
barbearia, não da interface.** A versão anterior descrevia as próprias
decisões de design para quem estava usando o produto — havia seção
explicando "densidade útil", card de estado vazio dizendo que ele existia
para "evitar ruído e reforçar clareza visual" e tabela de clientes
anunciando o uso de `useDeferredValue`. Vocabulário de designer dentro da
tela do operador é ruído.

O que mudou na prática:

- Título do dashboard deixou de ser "Controle o turno inteiro sem perder
  legibilidade" e virou "O que está acontecendo no salão agora".
- Mensagens de erro dizem o motivo e o horário: *"Rafael Costa já tem
  cliente das 09:00 às 09:50"*, não "conflito detectado".
- Estados vazios explicam o que apareceria ali, em vez de justificar o
  próprio layout.
- Um idioma só: `Chair 01` virou `Cadeira 01`, e cargos como *Master
  Barber* viraram *Barbeiro-chefe*.
- Erro de campo aparece embaixo do campo, com `aria-invalid` e
  `aria-describedby`; só o conflito de agenda, que depende de barbeiro,
  cadeira e horário ao mesmo tempo, fica no bloco final do formulário.
- Depoimentos e planos estão marcados como fictícios. É um projeto de
  portfólio: inventar prova social sem avisar custa mais credibilidade do
  que ganha.

---

### Regras de agendamento

O núcleo de regras vive em `src/domain/scheduling.ts`: um módulo puro, sem React
e sem dependência dos dados simulados. Ele responde três perguntas que qualquer
barbearia precisa resolver:

- **Onde cabe um encaixe?** `findAvailableSlots` percorre o expediente em passos
  de 10 minutos e devolve só as janelas em que o atendimento inteiro cabe, já
  descontando os horários ocupados, o intervalo de limpeza e a capacidade de
  cadeiras.
- **Esse agendamento pode ser gravado?** `validateBooking` recusa horário
  inválido, duração inválida, encaixe fora do expediente, barbeiro ocupado e
  cadeira ocupada — devolvendo o motivo de cada bloqueio, não um booleano.
- **A agenda carregada está consistente?** `findConflicts` varre os
  atendimentos e aponta choques de barbeiro ou de cadeira.

Os intervalos são tratados como semiabertos (`[início, fim)`), então um
atendimento que termina às 10:00 não conflita com outro que começa às 10:00 —
detalhe que costuma virar bug em agenda feita às pressas.

Os números da agenda e a ocupação exibida no dashboard são **calculados a partir
dos atendimentos** (`getScheduleSummary`, `getOccupancyRate`), não escritos à mão
no mock. Ao confirmar um encaixe na tela de agenda, ocupação, duração média,
cadeiras em uso e as próximas janelas livres se atualizam juntas.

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
- Vitest
- Lucide Icons
- Componentes no padrão shadcn/ui

---

## Arquitetura

```txt
src/
  app/          rotas, layouts e páginas do App Router
  components/   componentes compartilhados de UI e layout
  data/         dados simulados centralizados
  domain/       regras de agendamento puras, com testes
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
  Toda animação respeita `prefers-reduced-motion`: quem desativa movimento no
  sistema recebe a interface estática, sem perder informação.
- **Camada de dados simulados** centralizada para facilitar futura troca por Supabase/API.
- **Regras de negócio isoladas em `domain/`**, sem React: dá para testar sem
  renderizar componente e trocar mock por API sem reescrever a lógica.
- **Vitest** cobrindo as regras de agenda, que é onde um erro custa caro
  (dois clientes na mesma cadeira).

---

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
```

Acesse localmente em:

```txt
http://localhost:3000
```

---

## Status atual

- Build de produção configurado
- Lint, typecheck e testes disponíveis via scripts
- Regras de agendamento implementadas e cobertas por 26 testes unitários
- CI no GitHub Actions rodando lint, typecheck, testes e build
- Interface principal e dashboard implementados
- Dados simulados centralizados
- Sem backend real neste momento (os encaixes vivem no estado da página)
- Sem autenticação real neste momento

---

## Roadmap

- Conectar clientes, agenda e serviços ao Supabase
- Adicionar autenticação com Supabase Auth
- Criar rotas protegidas para o dashboard
- Persistir os encaixes criados na tela de agenda
- Estender as regras para agenda de vários dias e folga de barbeiro
- Adicionar testes de componente para o formulário de encaixe

---

## O que este projeto demonstra

- Criação de interface com React/Next.js
- Organização de componentes e módulos
- Responsividade e adaptação mobile
- Dashboard com métricas, cards e gráficos
- Formulários com validação
- Regra de negócio escrita como código testável, separada da interface
- Testes unitários e pipeline de CI
- Capacidade de transformar uma ideia de negócio em aplicação web apresentável

---

## Autor

**Maurício da Conceição Silva Júnior**  
Front-end React Júnior | Estudante de ADS

- GitHub: https://github.com/Juniorsilva-tech
- Portfólio: https://mjr-forge-portfolio.vercel.app
- Email: mauriciojr07052006@gmail.com
