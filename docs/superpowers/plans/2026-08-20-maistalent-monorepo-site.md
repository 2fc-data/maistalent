# Plano — Site Mais Talent + Monorepo Unificado

**Data:** 2026-08-20
**Spec:** `docs/superpowers/specs/2026-08-20-maistalent-site-design.md`
**Status:** Pronto para execução

---

## Visão geral

Unificar `app/` num monorepo (npm workspaces + Turborepo) com 2 apps
(`apps/rh_spa` Vite, `apps/rh_api` NestJS), recriar o site institucional
maistalent.com.br (exceto blog) dentro do `rh_spa`, acrescentar módulo
`contact` no `rh_api`, dashboard básico e roteamento completo.

## O primeiro passo

Criar a infraestrutura do monorepo na raiz `app/` e mover os apps para `apps/`.
Sem isso nenhuma verificação (`turbo run …`) funciona e o resto do plano fica
bloqueado.

## Tarefas

### TASK 1 — Scaffold do monorepo

**Arquivos:**
- `app/package.json` — `private: true`, `workspaces: ["apps/*"]`, scripts raiz `dev`, `build`, `lint`, `typecheck` delegando ao `turbo`.
- `app/turbo.json` — pipeline com tarefas `dev`, `build`, `lint`, `typecheck` (cache/cacheDir padrão).
- `app/tsconfig.base.json` — base compartilhada (strict, esModuleInterop, skipLibCheck).
- `app/.gitignore` — node_modules, dist, .turbo, cobertura, logs.
- `app/README.md` — instruções de setup/dev/verificação.

**Passos:**
1. `mkdir -p app/apps`
2. `git mv app/rh_spa app/apps/rh_spa` e `git mv app/rh_api app/apps/rh_api` (ou `mv` — ainda não há git raiz; será `mv` simples).
3. Remover `app/apps/rh_spa/.git` (repo único na raiz).
4. Criar os arquivos acima.
5. `git init` na raiz `app/`, `git add -A`, commit inicial `docs(root): monorepo workspace scaffold`.

**Verificação:**
1. `npm install` na raiz funcione resolve os 2 workspaces.
2. `npx turbo run typecheck` rode nos 2 apps.

**Fora de escopo desta tarefa:** nada de código-fonte de app; apenas infra.

---

### TASK 2 — Download + otimização de assets do site

**Arquivos:**
- `app/apps/rh_spa/src/assets/site/` — `logo`, `banners/`, `services/`, `fotos/`, `icones.svg`.

**Passos:**
1. Levantar lista de URLs de imagem em `wp-content/uploads` do site original (via HTML das páginas alvo).
2. Baixar para `/tmp/opencode/maistalent-assets/` preservando estrutura.
3. Otimizar (reduzir peso sem perder aparência) com script `sharp` — se `sharp` não instalável, usar `npx imagemin` ou manter originais.
4. Copiar otimizados para `src/assets/site/` e registrar `app/apps/rh_spa/src/assets/site/index.ts` exportando caminhos (imports estáticos).

**Verificação:**
1. `ls src/assets/site/**` contém imagens não-vazias.
2. Vite importa um asset sem erro (`import img from '@/assets/site/logo/logo.png'`).

**Fora de escopo:** imagens do blog; imagens de alta resolução não utilizadas.

---

### TASK 3 — Módulo `contact` no rh_api

**Arquivos:**
- `app/apps/rh_api/src/contact/contact.module.ts`
- `app/apps/rh_api/src/contact/contact.controller.ts`
- `app/apps/rh_api/src/contact/dto/contact.dto.ts`
- `app/apps/rh_api/src/contact/dto/recolocacao.dto.ts`
- `app/apps/rh_api/src/email/email.service.ts` (alterar — adicionar `sendContactTemplate`/`sendRecolocacaoTemplate` genérico)
- `app/apps/rh_api/src/app.module.ts` (registrar `ContactModule`)

**Passos:**
1. Criar DTOs `class-validator`: `ContactDto` (nome, email, telefone?, mensagem) e `RecolocacaoDto` (nome, email, telefone?, area/pretensao?, mensagem).
2. `EmailService.sendContact(tipo, contato)` — envia notificação interna (obrigatório) e resposta automática ao remetente (opcional, conf. env).
3. `ContactController` com `POST /contact` e `POST /contact/recolocacao`, injetando `EmailService`, sem tocar em banco.

**Verificação:**
1. `turbo run lint` e `turbo run build` no rh_api.
2. `curl -X POST localhost:3000/contact -H 'Content-Type: application/json' -d '{...}'` → 201 e e-mail enviado (em dev, logar em vez de enviar se `NODE_ENV !== 'production'` — garantir fallback).

**Fora de escopo:** persistência em banco; fila/retry.

---

### TASK 4 — Dados + Layout público

**Arquivos:**
- `app/apps/rh_spa/src/site/data/services.ts` — 8 serviços (`slug`, `titulo`, `resumo`, `descricao`, `icone`, `imagem`, `destaques[]`, `moeda`/resultados).
- `app/apps/rh_spa/src/site/data/testimonials.ts` — depoimentos (carousel).
- `app/apps/rh_spa/src/site/data/contact.ts` — email, telefones, endereço, redes.
- `app/apps/rh_spa/src/layouts/PublicLayout.tsx` — `Header` (menu + MobileDrawer) + `<Outlet/>` + `Footer`.
- `app/apps/rh_spa/src/site/components/Header.tsx`, `Footer.tsx`, `Hero.tsx`, `Stats.tsx`, `TestimonialsCarousel.tsx`, `CTASection.tsx`, `Card.tsx`, `FormField.tsx` (reusa `ui/*`).

**Passos:**
1. Gravar os 8 serviços com dados reais do site original (conteúdo de cada página de portfólio).
2. Criar Header fixo (logo, `NavLink` ativos, CTA "Fale Conosco", menu mobile), Footer 4 colunas + copyright.
3. Componentes visuais fiéis: paleta vinho/dourado/verde, serif para títulos, sem afetar telas auth (escopo via CSS de página).

**Verificação:**
1. `turbo run lint` + `typecheck` no rh_spa.
2. `npm run dev` e navegação `Header`/`Footer` com `react-router`.

**Fora de escopo:** blog, animações complexas.

---

### TASK 5 — Páginas institucionais (9 páginas)

**Arquivos (em `app/apps/rh_spa/src/site/pages/`):**
- `HomePage.tsx` — Hero, resumo serviços, stats, depoimentos, CTA.
- `AboutPage.tsx` — missão/visão/valores, equipe, histórico.
- `ServicesPage.tsx` — grid dos 8 serviços (`ServiceCard`).
- `ServiceDetailPage.tsx` — `/services/:slug`, renderiza `data/services.ts`, breadcrumb, outros serviços.
- `MentoriaPage.tsx`
- `RecolocacaoPage.tsx` — formulário (TASK 6)
- `EtapasProjetoPage.tsx`
- `ContratamosTalentosPage.tsx`
- `ContactPage.tsx` — info + formulário (TASK 6)

**Passos:**
1. Criar cada página com `SEO`, conteúdo fiel ao site original, imagens de `assets/site`.
2. Registro de rotas em `App.tsx` (TASK 7).

**Verificação:**
1. Rotas renderizam sem erro com `react-router`.
2. `ServiceDetailPage` de `slug` inválido → `Navigate` para `/servicos`.

**Fora de escopo:** conteúdo do blog.

---

### TASK 6 — Formulários (contato + recolocação)

**Arquivos:**
- `app/apps/rh_spa/src/site/pages/ContactPage.tsx` (alterar — conectar form)
- `app/apps/rh_spa/src/site/pages/RecolocacaoPage.tsx` (alterar — conectar form)
- `app/apps/rh_spa/src/services/contact.service.ts` (novo)

**Passos:**
1. `contact.service.ts` — `sendContact(payload)`, `sendRecolocacao(payload)` usando a instância `api`.
2. Zod schemas + `react-hook-form` + `sonner` (sucesso/erro), disable durante submit.

**Verificação:**
1. `turbo run lint` + `typecheck`.
2. Envio real contra rh_api dev.

**Fora de escopo:** upload de currículo/arquivo (apenas campos).

---

### TASK 7 — Roteamento + Dashboard

**Arquivos:**
- `app/apps/rh_spa/src/App.tsx` (alterar — registrar todas as rotas)
- `app/apps/rh_spa/src/pages/Dashboard/Dashboard.tsx` (novo)
- `app/apps/rh_spa/src/components/ProtectedRoute/ProtectedRoute.tsx` (alterar — redirecionar para `/login`)

**Passos:**
1. Em `App.tsx`: `<Route path="/" element={<PublicLayout/>}>` agrupando as 9 rotas institucionais; telas auth em `/login` etc.; `/dashboard` protegido.
2. Mover componente de login para rota `/login` (ajustar links internos).
3. Dashboard: boas-vindas (nome do `user` no `sessionStorage`), botão `Sair`, placeholder `/dashboard/users`.
4. `ProtectedRoute` passa a redirecionar para `/login`.

**Verificação:**
1. Logout → redireciona; login → dashboard.
2. Acesso direto a `/dashboard` sem sessão → `/login`.

**Fora de escopo:** `/dashboard/users` funcional (placeholder).

---

### TASK 8 — Verificação final

**Passos:**
1. `turbo run lint`
2. `turbo run typecheck`
3. `turbo run build`
4. Teste manual: público (Home, Serviços, detalhe, Contato), auth (login→dashboard, logout), formulário contato.

**Saída:** listagem de checks verdes; relatório resumido.

---

## Issues / travas

- **Site original indisponível p/ download de imagens** → baixar na TASK 2 já em /tmp; se falhar, usar placeholder local e anotar.
- **Paleta/auth conflito** → escopo visual restrito às rotas `PublicLayout`.
- **sharp indisponível** → fallback `npm i -D sharp` em /tmp script; senão manter originais.

## Estimativa

8 tarefas; tamanho médio (TASK 5 é a maior).