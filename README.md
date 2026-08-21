# RH Monorepo

Monorepo da RH — SPA (Vite + React + Tailwind v4 + shadcn/ui) + API (NestJS + MySQL/Sequelize).

## Estrutura

```
app/
├── apps/
│   ├── rh_spa/   # SPA — site institucional Mais Talent + auth + dashboard
│   └── rh_api/   # API NestJS — auth, users, profiles, rules, email, contact
├── docs/superpowers/  # specs e planos
├── turbo.json
└── package.json
```

## Setup

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev          # roda rh_spa (vite) + rh_api (nest watch)
```

## Verificação

```bash
npm run lint
npm run typecheck
npm run build
```

> A SPA espera o `rh_api` em `VITE_API_URL` (padrão `http://localhost:3000`).# maistalent
# maistalent
# maistalent
