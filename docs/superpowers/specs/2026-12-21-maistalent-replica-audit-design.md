# Mais Talent — Auditoria de Fidelidade + Conclusão do Site (replica-skill)

**Data:** 2026-12-21
**Status:** Aguardando revisão do usuário
**Spec anterior:** `docs/superpowers/specs/2026-08-20-maistalent-site-design.md` (aprovado, parcialmente implementado)
**Método:** cadeia adaptada do [replica-skill](https://github.com/Jakeschincariol/replica-skill) (Abordagem 3 — cadeia completa, sem rebrand)

---

## 1. Contexto

O monorepo `app/` (npm workspaces + Turborepo) contém:

- `apps/rh_spa` — Vite + React 19 + TypeScript + Tailwind v4 + shadcn/ui + react-router. Site institucional parcialmente implementado: **Home, Sobre, Serviços (listagem + detalhe), Contato** funcionam; auth (`/login`, `/new-password`, `/confirm-email`, `/auth/callback`) e `/dashboard` existem; assets do site original já versionados em `src/assets/site/`.
- `apps/rh_api` — NestJS + MySQL/Sequelize, **já com** módulos `auth` (login/JWT), `users`, `profiles`, `rules`, `email` e **`contact`** (`POST /contact`, `POST /contact/relocation`).

O site alvo `https://www.maistalent.com.br/` (WordPress) é o site da própria empresa — **a marca é mantida; não há rebrand**.

### Diferença em relação ao site alvo

| Item | Status |
|---|---|
| Home, Sobre, Serviços, Contato | Existem — auditando fidelidade |
| Mentoria de Carreira | Falta |
| Em busca de recolocação | Falta |
| Para Clientes → Etapas do Projeto | Falta |
| Para Clientes → Contratamos Talentos | Falta |
| Artigos (blog: listagem + post) | Falta — **incluído nesta rodada** (decisão do usuário) |
| 404 | Falta |

## 2. Decisões aprovadas

| Tema | Decisão |
|---|---|
| Abordagem | Cadeia replica-skill completa adaptada (Abordagem 3) |
| Escopo | Recon → diff de auditoria → correções → build (4 páginas + blog) → testes → diff final → auditoria de marca → launch/SEO → preflight de deploy |
| Fidelidade | **Estrutural + funcional** (mesmas seções, hierarquia, fluxos, estados; cores/tipografia fiéis na média). Sem caça a pixel com `imgdiff.py` |
| Blog | **Incluído** — listagem por categoria, página de post, item de menu |
| Conteúdo do blog | **Híbrido:** WP REST API em runtime com fallback para dados estáticos versionados |
| Marca | Mantida (site próprio). `replica-brand` roda como **auditoria** (sweep invertido + consistência), sem rebrand |
| Deploy | **Hostinger** (novo host; hoje hospedado na SmMind). SPA estática + `rh_api` Node. Esta rodada entrega o `preflight.md` e o checklist de publicação; a execução do deploy é o passo final da cadeia, após o preflight passar |
| Testes | **`replica-test`**: plano de testes + specs Playwright (não há suíte hoje) |
| Auth/dashboard | Fora da auditoria (não têm equivalente no site alvo); regressão manual garantida |
| Backend desta rodada | Apenas **verificação/integração** do `contact` já existente + config de publicação. Novo módulo: só a camada de posts fica no frontend (não passa pelo backend) |

## 3. Cadeia e artefatos

Os skills do replica-skill são clonados para `/tmp/opencode/replica-skill/` (leitura das `SKILL.md` + ferramentas Python). Artefatos do projeto em **`replica/`** na raiz do monorepo:

```
replica/
├── recon.md            # mapa do site alvo (páginas, seções, componentes, estados)
├── features.csv        # matriz must/should/could × status (pending/done/partial)
├── recon-notes.md      # escopo e fora de escopo
├── audit.md            # divergências recon × implementação atual (priorizadas)
├── design/tokens.json  # tokens extraídos do tema original
├── test-plan.md        # plano de testes derivado do recon
├── bug-report.md       # bugs por severidade (gate: sem S1/S2 abertos)
├── parity-report.txt   # saída final do parity.py
├── brand-checklist.md  # auditoria de marca
├── launch/             # checklist de SEO/migração, mapeamento de redirects
└── preflight.md        # gate de deploy
```

Ordem de execução:

```
recon → diff(auditoria) → correções → build → backend(verificação)
      → test → diff(final) → brand(auditoria) → launch(SEO) → deploy(preflight+Hostinger)
```

## 4. Recon (`replica-recon`)

Leitura apenas de páginas públicas do site alvo (mesmo critério da spec anterior). Saída em `replica/recon.md` + `features.csv` + `recon-notes.md` cobrindo:

- **Páginas:** as 5 existentes, as 4 faltantes, blog (listagem + post), 404
- **Componentes recorrentes:** TopBar (telefone/horário/redes), Header (menu + dropdown "Para Clientes"), Hero slider da home, cards de serviço, bloco de estatísticas, carrossel de parceiros, seção de recolocação, footer (logo, atendimento, créditos)
- **Estados:** menu mobile aberto/fechado, slide do slider, formulários (vazio/preenchido/carregando/sucesso/erro), links do menu ativos, breadcrumb
- **`features.csv`:** colunas `feature,page,priority(must|should|could),status(pending|partial|done),notes`

## 5. Auditoria e correções (`replica-diff` → build)

Confronto `recon.md` × código atual em checklist estrutural/funcional, gerando `replica/audit.md` priorizado (S1 = página/fluxo ausente ou quebrado; S2 = seção faltando/divergente; S3 = detalhe). Correções aplicadas nas páginas existentes em seguida.

## 6. Build — páginas novas

### 6.1 Rotas

```
/mentoria-de-carreira                [nova]
/em-busca-de-recolocacao             [nova]
/para-clientes/etapas-do-projeto     [nova]
/para-clientes/contratamos-talentos  [nova]
/artigos                             [nova — listagem]
/artigos/:slug                       [nova — post]
*                                    [nova — 404]
```

### 6.2 Estrutura

```
src/
├── components/site/       + SectionTitle, ServiceCard, StatsCounter,
│                          PartnersCarousel, CTABox, Breadcrumbs, ArticleCard
├── pages/public/          + MentoriaPage, RecolocacaoPage, EtapasProjetoPage,
│                          ContratamosTalentosPage, ArtigosPage, ArtigoDetalhePage,
│                          NotFoundPage
├── data/                  + posts/ (fallback estático do blog)
└── services/              + posts.service.ts (camada híbrida)
```

Padrões seguem o que já existe em `pages/public/` e `components/site/`.

## 7. Blog híbrido

- **Runtime:** `GET {WP_API}/wp-json/wp/v2/posts?_embed&per_page=…` (`WP_API` = `https://www.maistalent.com.br`, configurável por `VITE_WP_API_URL`)
- **Fallback:** se fetch falhar ou exceder 5 s → `src/data/posts/*.json` (gerados por `npm run sync:posts`, script que baixa os posts via API e grava JSON estático; roda manualmente para atualizar)
- **Extração por post:** título, slug, data, excerpt, imagem destacada (se houver), categoria, HTML do corpo **sanitizado** (sem `<script>`, sem atributos `on*`; estilos inline do WP preservados)
- **Cache:** por sessão em memória (evita refetch a cada navegação)
- **Categorias:** listagem agrupada/filtrada conforme o recon (mínimo: listagem única + filtro por categoria se o original tiver)

## 8. Tokens de design

Extração do tema original (vinho/dourado/verde, serif para títulos) para variáveis CSS no `src/index.css` (Tailwind v4, CSS-first) — escopado às páginas institucionais. Telas de auth (teal) permanecem intactas. `replica/design/tokens.json` documenta os valores; `contrast.py` opcional para checagem WCAG.

## 9. Backend

- **Nada de desenvolvimento novo:** `auth`/Login e `contact` (`POST /contact`, `POST /contact/relocation`) já existem
- **Verificação:** contratos dos formulários da SPA batem com os DTOs do `rh_api` (nomes de campos, mensagens de erro, estados de loading/sucesso)
- **Blog não passa pelo backend** — SPA fala direto com o WP REST API
- **Publicação (Hostinger):** processo Node para o `rh_api` (PM2 ou equivalente ao plano), build estático da SPA, `.env` de produção (`DB_*`, `SMTP_*`, `VITE_API_URL`)

## 10. Testes (`replica-test`)

- `replica/test-plan.md` derivado dos fluxos do recon
- Specs Playwright (novo setup em `apps/rh_spa`):
  - navegação em todas as rotas públicas (200 + heading esperado)
  - menu mobile abre/fecha; dropdown "Para Clientes"
  - formulário de contato: sucesso, erro de validação, estado de loading
  - formulário de recolocação: sucesso/erro
  - blog: listagem renderiza; post abre; **cenário fallback** (API bloqueada → dados estáticos)
  - 404
  - regressão: login → dashboard
- **Gate:** nenhum bug S1/S2 aberto em `replica/bug-report.md`

## 11. Marca (`replica-brand` — auditoria)

- `sweep.py` com regra invertida: sinalizar em `src/` conteúdo de terceiros (nome/logo SmMind, créditos, textos de outras empresas)
- Checklist `replica/brand-checklist.md`: nome "Mais Talent" consistente, logo/variantes, paleta, fontes, tom de voz nas páginas novas

## 12. Launch (`replica-launch` — adaptado)

- `SEO.tsx` (existente) estendido a todas as páginas novas + blog (title, description, canonical, OG, Twitter card)
- `sitemap.xml` + `robots.txt` gerados no build (rotas públicas + posts)
- JSON-LD: `Organization` (home), `Article` (posts), `BreadcrumbList`
- Checklist de migração em `replica/launch/`: mapeamento de URLs antigas do WordPress → rotas novas (`/sobre-nos/ → /sobre`, `/portfolio/…`, `/category/artigos/ → /artigos`, etc.) com arquivo de redirects para o servidor da Hostinger
- Sem App Store/Play listing (não se aplica)

## 13. Deploy (`replica-deploy`)

- `replica/preflight.md`: lint/typecheck/build verdes + Playwright verde + `parity.py` com must-haves completos + sweep de marca limpo + checklist SEO completo
- Publicação na Hostinger: build da SPA, upload/serve estático, processo Node para `rh_api`, variáveis de ambiente, redirects da Seção 12, apontamento de DNS (o domínio aponta para a Hostinger)
- Migração: o site atual continua no ar até o preflight passar (sem janela de downtime desnecessária)

## 14. Verificação final

1. `turbo run lint && turbo run typecheck && turbo run build`
2. `npx playwright test`
3. `python3 replica-diff/parity.py replica/features.csv` → score reportado em `replica/parity-report.txt`
4. `python3 replica-brand/sweep.py .` limpo
5. Teste manual: rotas públicas, formulários, login → dashboard
6. Preflight aprovado antes do deploy

## 15. Fora de escopo

- Rebrand / `replica-brand` de rename
- Auditoria das telas de auth e dashboard
- Comentários, busca e shortcodes do WordPress
- App Store / Google Play listing
- Testes de unidade novos além do Playwright
- Comentários/aprovação automática de posts do WP
- Criação de conteúdo novo para o blog (usa o conteúdo público existente)

## 16. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| API WP indisponível/instável | Fallback estático + timeout de 5 s + teste do cenário fallback no Playwright |
| Tema WP mudar (layout alvo) | Recon snapshot documenta o estado atual; diff estrutural é a base |
| Sanitização de HTML do WP | Whitelist de tags/atributos; nenhum script inline renderizado |
| Conflito visual auth (teal) × site (vinho) | Escopo por rota/layout, como na spec anterior |
| Migração Hostinger (DNS, Node) | Checklist dedicado + preflight; site atual no ar até validação |
| Escopo crescer (11 skills) | Cadeia fixada na Seção 3; brand/launch adaptados e enxutos |

## 17. Entregáveis

- Código em `apps/rh_spa` (páginas, blog híbrido, SEO, 404) e verificação em `apps/rh_api`
- Artefatos em `replica/` (recon, audit, features, test-plan, parity, preflight…)
- Setup Playwright + specs
- Script `sync:posts`
- Spec deste arquivo + plano de implementação em `docs/superpowers/plans/`
