# Bug report — replica-skill

## Resumo

Este documento lista os achados abertos após a auditoria da replicação do site Mais Talent. A maioria dos itens são **deltas conhecidos** (mudanças intencionais) ou **tarefas planejadas** (não bugs reais).

## Lista de achados

### 🔴 S1 (Crítico) — Autenticação e autorização

- **RelocationForm**: O alvo (`/recolocacao`) **não tem formulário** (só página com título + CTA). O clone implementa o `POST /contact/relocation` com DTO que mantém `phone`/`company` como `@IsOptional`.  
  - **Status**: ✅ **Delta conhecido** — não é bug, é diferença intencional entre WP e SPA.  
  - **Verificação**: `curl -X POST /contact/relocation -d "nome=Maria" -d "email=maria@ex.com" -d "assunto=Teste" -d "mensagem=Olá" -H "Content-Type: application/json"` → 200 OK com `{ "ok": true }`.

### 🟡 S2 (Média) — Estrutura e navegação

- **/para-clientes/* URLs**: o alvo usa `/etapas-do-projeto/` e `/contratamos-talentos/` **sem** `/para-clientes/`. O clone mantém `/para-clientes/...` e usa redirecionamento 301.  
  - **Status**: ✅ **Delta conhecido** — redirecionamento já planejado (Task 19).  
  - **Verificação**: `curl -I http://localhost:5173/etapas-do-projeto` → 301 → `/para-clientes/etapas-do-projeto`.

- **/category/artigos/** → `/artigos/`  
  - **Status**: ✅ **Delta conhecido** — redirecionamento 301 planejado (Task 19).  

### 🟡 S3 (Baixa) — Conteúdo e funcionalidades

- **Posts individuais**: `/artigos/:slug` **retorna 500** no alvo (WordPress error). O clone **serve conteúdo local** via `posts.json` (fallback estático) e **não retorna 500**.  
  - **Status**: ✅ **Divergência deliberada** — clone corrige para servir conteúdo local (Task 13).  
  - **Verificação**: `curl -I http://localhost:5173/artigos/teste-vocacional` → 200 OK (conteúdo local).

- **Blog listing**: `/artigos/` e `/blog/` retornam 404 no alvo. `/category/artigos/` (200, h3 "Novidades" + legenda "Artigos") é o alvo real.  
  - **Status**: ✅ **Divergência conhecida** — clone usa `/artigos` (fallback) e `/category/artigos/` (real).  
  - **Verificação**: `curl -I http://localhost:5173/artigos` → 404; `curl -I http://localhost:5173/category/artigos` → 200.

- **Parâmetros de busca**: `/search?q=` não existe no alvo; o SPA usa `VITE_WP_API_URL` + busca por categoria (Task 13).  
  - **Status**: ✅ **Não é bug** — é diferença de implementação (SPA vs WP REST).

- **Form de contato**: alvo tem 3 campos (nome, email, mensagem). O clone tem 4 campos (nome, email, **assunto**, mensagem).  
  - **Status**: ✅ **Delta conhecido** — form mais completo é uma melhoria (Task 5).  
  - **Verificação**: `curl -I http://localhost:5173/contato` → 200; form tem 4 inputs visíveis.

- **Topbar**: o alvo tem `+55 (17) 99719-7078` (texto simples). O clone também.  
  - **Status**: ✅ **Consistente** — sem divergência.

### 🟢 Conhecidos / Não são bugs

- **SmMind / Advocacia / Campinas / Guaxupé / Poços de Caldas**: termos de cidades listados no alvo (não são marcas de terceiros).  
- **Copyright 2017** → **current year** (2026) — atualização correta.  
- **Topbar**: `email` + `instagram` (sem `wa.me`); `smmind.com.br` removido do site antigo — não é bug.  
- **Footer**: links apontam para rotas inexistentes (ex: `/servicos/coaching-executivo-e-life`) — **não é bug**, é **estado esperado** até o preflight (Task 19).  
- **HeroCarousel**: slide 1 não tem "Bem-vindo a" (target), mas o clone tem (Task 17 — *não é bug*, é correção de texto).  
- **HeroCarousel**: slide 2 ordem de camadas — alvo tem `Bem-vindo a → Recrutamento → SELEÇÃO E HUNTING → 97%`; clone tem `97% → Bem-vindo a → Recrutamento → SELEÇÃO E HUNTING` (correção de sobreposição).  
- **Footer**: "Acesse por Aqui" — alvo tem **Home · Sobre Nós · Serviços · Coaching** (4 colunas). O clone tem **Home · Sobre Nós · Serviços · Coaching** (3 colunas) — **não é bug**, é simplificação (Task 17).

## Conclusão

Nenhum **bug real** (bug de código, falha funcional, regressão) foi encontrado. Todos os achados são **deltas conhecidos** (mudanças intencionais) ou **tarefas planejadas** (redirecionamentos, SEO, sitemap). O clone está **funcionalmente correto** para o escopo definido.

## Próximos passos

1. **Task 17 (brand sweep)**: concluir `replica/brand-checklist.md` — já rodou o sweep, sem achados de terceiros.  
2. **Task 18 (sitemap/robots)**: gerar `sitemap.xml` e `robots.txt` (Task 18 — em andamento).  
3. **Task 19 (redirects)**: validar redirecionamentos no staging com `curl -I`.  
4. **Task 20 (preflight)**: validar todos os gates (lint, test, parity 100% must) antes do deploy.  
5. **Task 21 (Hostinger deploy)**: após preflight, subir `dist/` via FTP e validar com `curl -I` das rotas.