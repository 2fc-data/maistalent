# Mais Talent — Site Institucional Unificado + Monorepo

**Data:** 2026-08-20
**Status:** Aprovado
**Produto:** recriar o site institucional da Mais Talent Consultoria (maistalent.com.br) dentro do `rh_spa`, transformá-lo em monorepo (npm workspaces + Turborepo) e unificar com a autenticação e o dashboard existentes.

---

## 1. Contexto

Hoje a pasta `app/` contém dois projetos independentes:

- `app/rh_spa` — SPA React 19 + Vite + TypeScript + Tailwind v4 + shadcn/ui (componentes em `src/components/ui/`) + react-router + react-query + framer-motion + react-helmet-async. Contém apenas as rotas de autenticação (`/`, `/new-password`, `/confirm-email`, `/auth/callback`) e componentes `login`, `signup`, `ProtectedRoute`, `SEO` e os primitivos `ui/*`. O `Login` navega para `/Dashboard` (tela inexistente hoje).
- `app/rh_api` — API NestJS 11 + MySQL/Sequelize; módulos `auth` (JWT + social), `users`, `profiles`, `rules`, `email` (nodemailer SMTP). Não é repo git.

O site alvo **maistalent.com.br** é institucional (WordPress) e possui: Home, Sobre Nós, Serviços (com 8 páginas de portfólio), Mentoria de Carreira, Em busca de recolocação, Para Clientes (Etapas do Projeto, Contratamos Talentos), Artigos (blog) e Contato. Visual próprio: paleta vinho/dourado/verde, tipografia serifada para títulos.

O objetivo é unificar tudo num único SPA: site institucional público + autenticação + dashboard autenticado.

## 2. Decisões aprovadas

| Tema | Decisão |
|---|---|
| Ferramenta de monorepo | npm workspaces + Turborepo |
| Estrutura de pacotes | Apenas 2 apps: `apps/rh_spa`, `apps/rh_api` |
| Git | Repo único na raiz (`app/`); remover `.git` do rh_spa; commit inicial |
| Escopo da entrega | Tudo exceto blog/Artigos (item de menu aparece como "em breve") |
| Identidade visual | Copiar visual fiel do site original (vinho/dourado) nas páginas institucionais; telas de auth permanecem como estão (standalone teal) |
| Assets | Baixar imagens do `wp-content`, **otimizar** (manter aparência) e versionar em `apps/rh_spa/src/assets/site/` |
| Rotas | `/` Home pública; `/login` autenticação; `/dashboard` protegido por `ProtectedRoute`; institucional sob `PublicLayout` (Header+Footer) |
| Telas de auth | Standalone (card centralizado), apenas muda a URL para `/login` |
| Formulários | Contato e Em busca de recolocação **funcionais** via novo módulo `contact` no `rh_api` (reusa `EmailService`) |
| Dashboard | Básico: boas-vindas com nome do usuário, logout, placeholder `/dashboard/users` |

## 3. Estrutura alvo do monorepo

```
app/                                   # root do workspace (npm + Turborepo)
├── package.json                       # private, workspaces: apps/*
├── turbo.json                         # pipeline dev/build/lint/typecheck
├── tsconfig.base.json
├── .gitignore
├── README.md
├── docs/superpowers/specs/
└── apps/
    ├── rh_spa/                        # site + auth + dashboard (Vite)
    └── rh_api/                        # NestJS
```

## 4. Roteamento do rh_spa

```
/                                     Home (público, PublicLayout)
/sobre                                Sobre Nós
/servicos                             Serviços (listagem)
/servicos/:slug                       Página de portfólio (8 serviços)
/mentoria-de-carreira                 Mentoria de Carreira
/em-busca-de-recolocacao              Em busca de recolocação
/para-clientes/etapas-do-projeto      Etapas do Projeto
/para-clientes/contratamos-talentos   Contratamos Talentos
/contato                              Contato + formulário
/login /new-password /confirm-email /auth/callback   (standalone)
/dashboard                            (ProtectedRoute)
```

## 5. Estrutura de componentes (rh_spa)

```
src/
├── layouts/
│   ├── PublicLayout.tsx              Header + Footer com <Outlet/>
├── site/                             # conteúdo institucional (visual fiel)
│   ├── components/                   Header, Footer, Hero, Stats, Testimonials/Carousel,
│   │                                 ContactInfo, ServiceCard, CTA, FormFields…
│   ├── pages/                        HomePage, AboutPage, ServicesPage, ServiceDetailPage,
│   │                                 MentoriaPage, RecolocacaoPage, EtapasProjetoPage,
│   │                                 ContratamosTalentosPage, ContactPage
│   └── data/                         services.ts, testimonials.ts, contact.ts
├── assets/site/                      logo, banners, fotos (otimizados, locais)
```

- `SEO` existente é reutilizado em todas as páginas públicas.
- `services/:slug` renderiza a partir de `data/services.ts`.

## 6. Backend (rh_api)

Novo módulo **contact** (sem banco nesta entrega):

- `ContactModule`, `ContactController`:
  - `POST /contact` — formulário de contato
  - `POST /contact/recolocacao` — envio de currículo/interesse de recolocação
- Injeta `EmailService` existente (nodemailer SMTP) para notificar email interno e enviar resposta automática.
- DTOs com `class-validator`; rejeição com `class-transformer` (padrão dos demais módulos).

## 7. Dashboard

- `/dashboard`: boas-vindas com nome (`user` do `sessionStorage`), botão **Sair** (`auth.service.logout`), link placeholder para `/dashboard/users`.
- Protegido por `ProtectedRoute` (já existente, redireciona para `/` se não autenticado — ajustar para `/login`).

## 8. Visual e assets

- Páginas institucionais: copiar fidel — paleta vinho/dourado/verde do site original; carregar fontes e CSS específicos do site apenas nessas páginas (via estilos/utilitários locais), sem afetar telas de auth (teal).
- Fotos: baixar de `wp-content/uploads`, otimizar (ex.: `sharp` via script, ou manual se indisponível), salvar em `apps/rh_spa/src/assets/site/`.

## 9. Formulários

- `contact` e `recolocacao` no frontend usam a instância `api` (`services/api.ts`) apontando para os novos endpoints do `rh_api`.
- Estados de carregando/sucesso/erro com componentes `ui/*` (form, field, button, alert, sonner).

## 10. Verificação

- `turbo run lint`
- `turbo run typecheck`
- `turbo run build`
- Teste manual: rotas públicas, fluxo login → dashboard, envio do formulário de contato.
- Sem testes de unidade novos nesta entrega (não há suite existente).

## 11. Fora de escopo

- Blog/Artigos (conteúdo) — link como "em breve"
- Listagem de usuários funcional (`/dashboard/users` placeholder)
- Persistência de contatos em banco
- Testes de unidade novos

## 12. Riscos e mitigação

- **Disponibilidade do site original** para baixar imagens → baixar agora e versionar localmente.
- **Conflito visual entre login (teal) e site (vinho/dourado)** → escopo escopado por rota/layout; auth permanece standalone.
- **Build/typecheck quebrado** → validar com turbo após cada grande etapa; manter imports com alias `@`.