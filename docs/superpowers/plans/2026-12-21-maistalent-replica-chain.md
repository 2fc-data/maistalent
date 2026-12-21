# Plano de Implementação — Cadeia replica-skill completa (Abordagem 3)

**Spec:** `docs/superpowers/specs/2026-12-21-maistalent-replica-audit-design.md` (Status: Aprovado — implementado)
**Data:** 2026-12-21
**Alvo:** https://www.maistalent.com.br/ (site institucional — **sem rebrand**, marca Mais Talent mantida)
**Entregável:** clone funcional em `apps/rh_spa/` com cadeia completa: recon → design → build → test → diff → brand → launch → deploy

> **Nota do `writing-plans`:** a spec tem 7 fases. Neste plano elas são **sequenciais** e cada fase
> deixa o repositório em estado verificável (`lint`/`typecheck`/`build` verdes). Se interrompido,
> pare no fim da fase — a Fase C já entrega o site completo; D–G são qualificação.

---

## 0. Contexto que quem executa precisa saber

### 0.1 Estrutura do monorepo

```
app/ (raiz — npm workspaces + Turborepo)
├── apps/rh_spa/        # Vite + React 19 + TS + Tailwind v4 + shadcn/ui  → package name "rh-consulting"
│   ├── src/
│   │   ├── App.tsx                 # rotas públicas + auth + dashboard (L33–48)
│   │   ├── layouts/PublicLayout.tsx
│   │   ├── components/site/        # Header, Footer, TopBar
│   │   ├── components/SEO/SEO.tsx  # react-helmet-async — usado só em auth
│   │   ├── pages/public/           # Home, Sobre, Servicos, ServicoDetalhe, Contato
│   │   ├── data/site.ts            # conteúdo central (services, phases, testimonials…)
│   │   ├── services/api.ts         # axios → VITE_API_URL (localhost:3000)
│   │   └── index.css               # Tailwind v4 CSS-first (@theme inline)
│   └── vite.config.ts              # vitest: environment jsdom, setupFile ./src/test-setup.ts (ARQUIVO INEXISTE)
├── apps/rh_api/        # NestJS — auth + contact (POST /contact, POST /contact/relocation)
├── docs/superpowers/   # specs/ e plans/
└── (será criado) replica/          # artefatos da cadeia replica-skill
```

Comandos de verificação (raiz):

```bash
npx turbo run lint typecheck build --filter=rh-consulting
npm run test -w rh-consulting            # vitest (hoje quebra — ver Task 3)
```

Convenções:

- Alias `@` → `src` (em `vite.config.ts` e tsconfig).
- Tailwind v4 **CSS-first**: tokens em `src/index.css` via `@theme inline`; **não existe `tailwind.config`**.
- Componentes do site em `src/components/site/`; shadcn/ui em `src/components/ui/`.
- Páginas públicas em `src/pages/public/`, montadas pelo `PublicLayout`.
- Conteúdo de página centralizado em `src/data/site.ts`.
- Licença/copyright no topo dos arquivos (ver cabeçalho de `App.tsx`).

### 0.2 Fatos verificados (não presumidos)

| Item | Fato |
|---|---|
| `POST /contact` | Existe em `rh_api` — `ContactDto` exige `name, email, subject, message` (opcional: `phone, company`) |
| `POST /contact/relocation` | Existe em `rh_api` — `RelocationDto`: `name*, email*, phone, currentRole, targetArea, experience` — **nenhum form consome** |
| Blog no alvo | `https://www.maistalent.com.br/wp-json/wp/v2/posts?_embed=1` funciona (post `aplicando-o-circulo-de-zorro`); categorias em `/wp-json/wp/v2/categories` |
| Menu do alvo | Home · Sobre Nós · Serviços · Mentoria · Em busca de recolocação · Para Clientes▾ (Etapas do Projeto, Contratamos Talentos) · Artigos · Contato |
| Form de contato do alvo | `your-name*`, `your-email*`, `your-subject*`, `your-message*` (bio de Liriani Guardiano no form) |
| Bloqueio do alvo | Home devolve **406** para curl sem User-Agent → usar `webfetch` ou `curl -A "Mozilla/5.0 …"` |
| Ferramentas replica-skill | `replica-diff/parity.py`, `replica-brand/sweep.py` — stdlib only; instalar em `/tmp/opencode/replica-skill` (não versionar) |
| `SEO.tsx` | Defaults errados: nome "RH Consultoria", descrição de advocacia; usado só nas telas de auth |
| Header `navItems` | Apontam para rotas **inexistentes**: `/servicos/mentoria-de-carreira`, `/servicos/recolocacao-profissional`, `/servicos/para-empresas`, `/blog` |
| `ContatoPage` | Usa `fetch` cru com `import.meta.env.VITE_API_URL`; **não envia `subject`** → 400 silencioso; sem estado de erro/sucesso |
| Testes | `vite.config.ts` referencia `./src/test-setup.ts` que **não existe**; sem script `test` no package.json; nenhum teste/unitário/spec existe |

### 0.3 Escopo das rotas novas (fixado na spec)

| Rota nova | Página | Origem do conteúdo |
|---|---|---|
| `/mentoria-de-carreira` | `MentoriaPage` | alvo `/portfolio/mentoria-de-carreira/` |
| `/em-busca-de-recolocacao` | `RecolocacaoPage` + form `RelocationDto` | alvo `/em-busca-de-recolocacao/` |
| `/para-clientes/etapas-do-projeto` | `EtapasProjetoPage` | alvo `/etapas-do-projeto/` |
| `/para-clientes/contratamos-talentos` | `ContratamosTalentosPage` | alvo `/contratamos-talentos/` |
| `/artigos` | `ArtigosPage` (listagem + filtro) | WP REST API (híbrido) |
| `/artigos/:slug` | `ArtigoDetalhePage` | WP REST API (híbrido) |
| `*` | `NotFoundPage` (404) | tema |

**Fora do escopo:** rebrand, telas de auth/dashboard (auditar/alterar), comentários/busca do WP, App Store, testes além dos definidos, conteúdo novo de blog, alterações no `rh_api` (só verificação de contrato).

---

## FASE A — Recon + Auditoria

### Task 1 — Setup do replica-skill e esqueleto de `replica/`

**Objetivo:** ferramentas da cadeia disponíveis e estrutura de artefatos criada.

**Arquivos:** `replica/` (novo, na raiz do monorepo)

**Passos:**

1. Clonar o skill em tmp (não versionar):
   ```bash
   git clone --depth 1 https://github.com/Jakeschincariol/replica-skill /tmp/opencode/replica-skill
   ```
2. Criar o esqueleto:
   ```
   replica/
   ├── recon.md  features.csv  recon-notes.md  audit.md
   ├── design/tokens.json
   ├── test-plan.md  bug-report.md  parity-report.txt
   ├── brand-checklist.md
   ├── launch/checklist.md  launch/redirects.htaccess
   └── preflight.md
   ```
3. Confirmar que as ferramentas rodam (stdlib only):
   ```bash
   python3 /tmp/opencode/replica-skill/replica-diff/parity.py --help || true
   python3 /tmp/opencode/replica-skill/replica-brand/sweep.py --help || true
   ```
   > Caminhos internos exatos podem variar — confirmar com `find /tmp/opencode/replica-skill -name '*.py'`.

**Critério de aceite:** estrutura criada; ferramentas localizadas.
**Commit:** `chore(replica): setup do replica-skill e esqueleto de artefatos`

---

### Task 2 — Recon do site alvo → `replica/recon.md`

**Objetivo:** mapear cada página do alvo (estrutura, seções, estados, formulários).

**Arquivos:** `replica/recon.md`, `replica/recon-notes.md`

**Fontes (somente páginas públicas):**

```
https://www.maistalent.com.br/
https://www.maistalent.com.br/sobre-nos/
https://www.maistalent.com.br/servicos/
https://www.maistalent.com.br/portfolio/mentoria-de-carreira/
https://www.maistalent.com.br/em-busca-de-recolocacao/
https://www.maistalent.com.br/etapas-do-projeto/
https://www.maistalent.com.br/contratamos-talentos/
https://www.maistalent.com.br/contato/
https://www.maistalent.com.br/category/artigos/
https://www.maistalent.com.br/<slug-de-post>/
```

> **Bloqueio conhecido:** 406 para curl sem UA (home). Usar `webfetch` ou
> `curl -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36"`.
> Registrar em `recon-notes.md`.

**Conteúdo de `recon.md`** (uma seção por página):

- Estrutura: TopBar (telefone `+55 (17) 99719-7078`, Seg–Sex 9:00–18:00, redes) → logo → menu → conteúdo → footer.
- Menu exato (confirmado no HTML): Home · Sobre Nós · Serviços · Mentoria · Em busca de recolocação · Para Clientes ▾ (Etapas do Projeto | Contratamos Talentos) · Artigos · Contato.
- Seções por página (home: slider, destaques de serviço, estatísticas, parceiros, recolocação, CTA).
- Estados: menu mobile (hamburger), slide ativo, dropdown aberto, form vazio/erro/sucesso, link ativo, breadcrumb.
- Blog: listagem em `/category/artigos/`, post individual com data-box (dia grande + mês), meta, excerpt, "leia mais".

**Conteúdo de `recon-notes.md`:** escopo, fora de escopo, bloqueio 406, decisões do usuário (fidelidade estrutural, blog híbrido, Hostinger).

**Critério de aceite:** recon cobre todas as 10 URLs; estados listados.
**Commit:** `docs(replica): recon do site alvo`

---

### Task 3 — Features + auditoria → `features.csv`, `audit.md`

**Objetivo:** lista de features priorizadas + diff entre recon e código atual, com os 3 bugs conhecidos.

**Arquivos:** `replica/features.csv`, `replica/audit.md`

**Passos:**

1. `features.csv` — cabeçalho exato `feature,page,priority,status,notes`; ≥ 40 linhas cobrindo menu, hero, seções de cada página, forms, blog, 404, SEO. `priority` ∈ `must|should|could`; `status` ∈ `pending|partial|done` (o que já existe → `done`/`partial`).
2. `audit.md` — tabela:
   ```md
   | # | Severidade | Achado | Evidência (arquivo:linha) | Correção |
   |---|---|---|---|---|
   | 1 | S1 | ContatoPage não envia `subject` → 400 | src/pages/public/ContatoPage.tsx | Task 7 |
   | 2 | S1 | Header navItems apontam p/ rotas inexistentes | src/components/site/Header.tsx:6-15 | Task 8 |
   | 3 | S1 | SEO.tsx nunca usado nas páginas + defaults errados | src/components/SEO/SEO.tsx | Task 9 |
   ```
   - **S1** = página/fluxo ausente ou quebrado · **S2** = seção faltando/divergente · **S3** = detalhe
3. Marcar no `features.csv` o `status` real atual (recon × código).

**Critério de aceite:** todo item `must` do `features.csv` tem achado no `audit.md`.
**Commit:** `docs(replica): features.csv e auditoria recon x codigo`

---

## FASE B — Design (tokens)

### Task 4 — Tokens do tema → `design/tokens.json` + `index.css`

**Objetivo:** paleta/tipografia do alvo disponíveis como tokens, sem quebrar telas auth/dashboard.

**Arquivos:**

- `replica/design/tokens.json` (novo)
- `apps/rh_spa/src/index.css` (extensão)
- `apps/rh_spa/index.html` (fontes)

**Tokens extraídos do CSS do tema** (`wp-content/themes/etalent/css/style-core.css` e `rftr-style-custom.css` — usar `webfetch`):

| Token | Valor | Uso |
|---|---|---|
| `--color-site-accent` | `#7cd8d0` (e `#81d8d0` no HTML — padronizar) | links hover, títulos do footer, badges, underline do menu, botão gradiente |
| `--color-site-nav` | `#000000` / texto `#ffffff` | barra de navegação |
| `--color-site-footer` | `#242424`; copyright `#131313`; links `#b2b2b2` → hover accent | footer |
| `--color-site-body` | `#727272` | texto corrido |
| `--color-site-heading` | `#383838` | h1–h6 |
| `--color-site-link` | `#545454` → hover `#333333` | âncoras |
| `--color-site-border` | `#e6e6e6` | bordas |
| `--color-site-topbar` | `#ededed` / texto `#727272` | top bar |
| `--color-site-button` | `#2F2F2F` / texto `#ffffff` | botões padrão |
| `--color-site-breadcrumb` | `#efefef` / texto `#898989` | breadcrumb |
| `--color-site-404` | `#23618e` / título `#ffffff` / caption `#c3e7ff` | página 404 |
| `--color-site-pagination-active` | `#190000` | paginação do blog |
| `--font-site` | **Hind** (400/500/600/700) | corpo, títulos, menu |
| `--font-site-quote` | **Droid Serif** | citações |
| Escala | body 15px/1.7 · h1 52 · h2 48 · h3 36 · h4 28 · h5 22 · h6 18 · menu 14px/600 uppercase | |
| Container | `1180px` (header/topbar `1140px`) | |

**Passos:**

1. Escrever `replica/design/tokens.json` com a tabela acima (JSON puro, com `source` apontando para a URL do CSS).
2. Em `src/index.css`, **fora** do bloco `@theme inline` existente (que serve auth), adicionar namespace próprio:
   ```css
   /* Site institucional — ver replica/design/tokens.json */
   @theme {
     --color-site-accent: #7cd8d0;
     --color-site-nav: #000000;
     --color-site-footer: #242424;
     --color-site-copyright: #131313;
     --color-site-body: #727272;
     --color-site-heading: #383838;
     --color-site-link: #545454;
     --color-site-border: #e6e6e6;
     --color-site-topbar: #ededed;
     --color-site-button: #2f2f2f;
     --color-site-breadcrumb: #efefef;
     --color-site-404: #23618e;
     --color-site-404-caption: #c3e7ff;
     --color-site-wine: #190000;
     --font-site: 'Hind', ui-sans-serif, system-ui, sans-serif;
     --font-site-quote: 'Droid Serif', ui-serif, Georgia, serif;
   }
   ```
   > Tailwind v4: `@theme` (não `inline`) emite variáveis e gera utilidades `bg-site-accent`, `text-site-heading`, `font-site`…
3. Carregar fontes no `index.html`: `<link>` Google Fonts `Hind:wght@400;500;600;700` e `Droid+Serif:ital@0;1`.
4. Aplicar `font-site` ao wrapper do `PublicLayout` (não ao `<body>`, para preservar auth):
   `<div className="flex min-h-screen flex-col font-site">`
5. **Não** alterar as variáveis OKLCH existentes.

**Critério de aceite:** `npx turbo run build --filter=rh-consulting` verde; utilitários `bg-site-accent` etc. funcionam em uma página pública.
**Commit:** `feat(spa): tokens de design do tema original`

---

## FASE C — Build (correções + páginas novas + blog)

### Task 5 — Corrigir `ContatoPage` (subject + estados)  `[TDD]`

**Objetivo:** `POST /contact` deixa de retornar 400; form igual ao do alvo; estados de erro/sucesso.

**Arquivos:**

- `apps/rh_spa/src/pages/public/ContatoPage.tsx`
- `apps/rh_spa/src/pages/public/ContatoPage.test.tsx` (novo)

**Passos:**

1. **RED — teste:**
   ```tsx
   import { render, screen } from '@testing-library/react';
   import userEvent from '@testing-library/user-event';
   import { describe, it, expect, vi, beforeEach } from 'vitest';
   import { ContatoPage } from './ContatoPage';

   describe('ContatoPage', () => {
     const fetchMock = vi.fn();
     beforeEach(() => { fetchMock.mockReset(); vi.stubGlobal('fetch', fetchMock); });

     it('envia subject no payload (contrato do ContactDto)', async () => {
       fetchMock.mockResolvedValue({ ok: true });
       render(<ContatoPage />);
       await userEvent.type(screen.getByPlaceholderText(/nome/i), 'Maria');
       await userEvent.type(screen.getByPlaceholderText(/e-?mail/i), 'maria@example.com');
       await userEvent.type(screen.getByPlaceholderText(/assunto/i), 'Contato site');
       await userEvent.type(screen.getByPlaceholderText(/mensagem/i), 'Olá');
       await userEvent.click(screen.getByRole('button', { name: /enviar|fale|contato/i }));
       const body = JSON.parse(fetchMock.mock.calls[0][1].body);
       expect(body).toMatchObject({ name: 'Maria', email: 'maria@example.com', subject: 'Contato site' });
     });

     it('mostra erro quando a API falha', async () => {
       fetchMock.mockResolvedValue({ ok: false, status: 400, json: async () => ({ message: ['Assunto é obrigatório'] }) });
       render(<ContatoPage />);
       // preencher e enviar…
       expect(await screen.findByRole('alert')).toHaveTextContent(/obrigat|erro|tente/i);
     });
   });
   ```
   > Ajustar seletores ao markup real após o GREEN; o contrato é o payload + `role="alert"`.
2. **GREEN:**
   - Adicionar campo `Assunto*` (placeholder `Assunto*`, como o alvo).
   - Enviar `{ name, email, subject, message }` (+ `phone`/`company` opcionais se existirem no form).
   - `if (!res.ok)` → extrair `message` do corpo e setar estado `error` com `role="alert"` (hoje o `catch` é silencioso).
   - Estados de UI: `loading` (botão desabilitado), `submitted` (mensagem de sucesso), `error`.
   - Trocar `fetch` cru por `api` de `@/services/api` (que já tem interceptador e baseURL).

**Verificação:** `npm run test -w rh-consulting` verde.
**Commit:** `fix(spa): formulario de contato alinhado ao ContactDto e ao site original`

---

### Task 6 — Corrigir menu do `Header` (rotas + dropdown)  `[TDD]`

**Objetivo:** menu navega para as rotas que existirão e reproduz o menu do alvo (inclui dropdown "Para Clientes").

**Arquivos:**

- `apps/rh_spa/src/components/site/Header.tsx`
- `apps/rh_spa/src/components/site/Header.test.tsx` (novo)

**Passos:**

1. **RED — teste:** renderizar `<Header />` dentro de `MemoryRouter` e assertar:
   - links para `/mentoria-de-carreira`, `/em-busca-de-recolocacao`, `/para-clientes/etapas-do-projeto`, `/para-clientes/contratamos-talentos`, `/artigos`, `/contato`.
   - **não** há link para `/servicos/mentoria-de-carreira`, `/servicos/recolocacao-profissional`, `/servicos/para-empresas`, `/blog`.
   - submenu "Para Clientes" contém os dois subitens.
2. **GREEN:**
   ```ts
   const navItems = [
     { label: 'Home', path: '/' },
     { label: 'Sobre Nós', path: '/sobre' },
     { label: 'Serviços', path: '/servicos' },
     { label: 'Mentoria de Carreira', path: '/mentoria-de-carreira' },
     { label: 'Em busca de recolocação', path: '/em-busca-de-recolocacao' },
     { label: 'Para Clientes', path: '#', children: [
       { label: 'Etapas do Projeto', path: '/para-clientes/etapas-do-projeto' },
       { label: 'Contratamos Talentos', path: '/para-clientes/contratamos-talentos' },
     ]},
     { label: 'Artigos', path: '/artigos' },
     { label: 'Contato', path: '/contato' },
   ] as const;
   ```
   - Item com `children`: renderizar `<button>` (desktop: abre no hover/foco com `aria-expanded`; mobile: expande inline — reaproveitar o estado existente do componente).
   - `isActive` passa a usar `location.pathname.startsWith(item.path)` (exceto `/`).

**Verificação:** testes verdes; `npx turbo run build --filter=rh-consulting` verde.
**Commit:** `fix(spa): menu com rotas corretas e dropdown Para Clientes`

---

### Task 7 — Corrigir `SEO.tsx` e ligar nas páginas públicas  `[TDD]`

**Objetivo:** SEO fala em nome da Mais Talent, tem domínio correto e é usado em todas as páginas.

**Arquivos:**

- `apps/rh_spa/src/components/SEO/SEO.tsx`
- `apps/rh_spa/src/components/SEO/SEO.test.tsx` (novo)

**Passos:**

1. **RED — teste:**
   - `render(<SEO title="Sobre Nós" />)` → `document.title` contém `Mais Talent` e **não** contém `RH Consultoria`.
   - default description **não** contém `Advocacia`.
   - `<SEO title="X" canonical="/sobre" description="d" image="/og.png" />` → `link[rel=canonical]` = `https://www.maistalent.com.br/sobre`; `meta[property="og:image"]` presente.
   - `<SEO jsonLd={{…}} />` → `script[type="application/ld+json"]` presente.
2. **GREEN:**
   - `name = 'Mais Talent'`, `siteUrl = 'https://www.maistalent.com.br'`.
   - `defaultDescription` = texto institucional da Mais Talent (recrutamento, seleção, treinamento e consultoria de RH em São José do Rio Preto).
   - novas props: `image?`, `jsonLd?: Record<string, unknown>`, `publishedAt?`.
   - manter `robots` e o comportamento de título `${title} | ${name}`.
3. Wire-up: adicionar `<SEO …>` em `HomePage`, `SobrePage`, `ServicosPage`, `ServicoDetalhePage` (title dinâmico), `ContatoPage` (cobre-se nas tasks de páginas novas).

**Verificação:** testes verdes; build verde.
**Commit:** `fix(spa): SEO com marca, dominio e suporte a OG/JSON-LD`

---

### Task 8 — Rotas novas + página 404  `[TDD]`

**Objetivo:** todas as rotas da Seção 0.3 registradas; 404 fiel ao tema.

**Arquivos:**

- `apps/rh_spa/src/App.tsx`
- `apps/rh_spa/src/App.test.tsx` (novo)
- `apps/rh_spa/src/pages/public/NotFoundPage.tsx` (novo)

**Passos:**

1. **RED — teste:** renderizar `<App />` (ou extrair `AppRoutes` para exportar) com `MemoryRouter initialEntries` para cada rota nova e assertar `<h1>` correspondente; rota inválida → texto da página 404.
2. **GREEN:**
   ```tsx
   <Route element={<PublicLayout />}>
     <Route path="/" element={<HomePage />} />
     <Route path="/sobre" element={<SobrePage />} />
     <Route path="/servicos" element={<ServicosPage />} />
     <Route path="/servicos/:slug" element={<ServicoDetalhePage />} />
     <Route path="/mentoria-de-carreira" element={<MentoriaPage />} />
     <Route path="/em-busca-de-recolocacao" element={<RecolocacaoPage />} />
     <Route path="/para-clientes/etapas-do-projeto" element={<EtapasProjetoPage />} />
     <Route path="/para-clientes/contratamos-talentos" element={<ContratamosTalentosPage />} />
     <Route path="/artigos" element={<ArtigosPage />} />
     <Route path="/artigos/:slug" element={<ArtigoDetalhePage />} />
     <Route path="/contato" element={<ContatoPage />} />
     <Route path="*" element={<NotFoundPage />} />
   </Route>
   ```
   > As páginas novas são criadas com `<h1>` provisório aqui e completadas nas Tasks 9–12.
3. `NotFoundPage`: fundo `bg-site-404`, "404" grande, "PÁGINA NÃO ENCONTRADA", caption `text-site-404-caption`, botão "Voltar para a Home" (fiel ao `.realfactory-not-found-*` do tema).

**Commit:** `feat(spa): rotas novas e pagina 404`

---

### Task 9 — `MentoriaPage` e `RecolocacaoPage` (+ form de recolocação)

**Objetivo:** duas páginas do alvo, com conteúdo real (sem inventar).

**Arquivos:**

- `apps/rh_spa/src/pages/public/MentoriaPage.tsx`
- `apps/rh_spa/src/pages/public/RecolocacaoPage.tsx`
- `apps/rh_spa/src/components/site/RelocationForm.tsx` (novo)
- `apps/rh_spa/src/data/site.ts` (blocos de conteúdo)
- testes das duas páginas

**Passos:**

1. Conteúdo textual: extrair do HTML da página do alvo (via `webfetch` ou curl c/ UA) e transcrever para `src/data/site.ts` (novo bloco `mentoria: {…}` e `recolocacao: {…}`) — **não inventar texto**.
2. `MentoriaPage`: hero/título (padrão das páginas existentes) + seções do alvo + CTA `/contato`.
3. `RecolocacaoPage`: hero + conteúdo + **`RelocationForm`** consumindo `POST /contact/relocation`:
   - campos `name*, email*, phone, currentRole, targetArea, experience` (contrato do `RelocationDto`).
   - TDD: teste de que o payload enviado contém `name`/`email`; erro → `role="alert"`; sucesso → mensagem.
   - reaproveitar o padrão de form/estados da Task 5.
4. Testes: página renderiza `<h1>` esperado e CTA.

**Commit:** `feat(spa): paginas Mentoria de Carreira e Em Busca de Recolocacao`

---

### Task 10 — `EtapasProjetoPage` e `ContratamosTalentosPage`

**Objetivo:** páginas "Para Clientes" do alvo.

**Arquivos:**

- `apps/rh_spa/src/pages/public/EtapasProjetoPage.tsx`
- `apps/rh_spa/src/pages/public/ContratamosTalentosPage.tsx`
- `src/data/site.ts` (conteúdo) + testes

**Passos:**

1. Extrair o texto real das duas páginas do alvo e transcrever para `site.ts`.
2. `EtapasProjetoPage`: sequência de etapas do projeto — reaproveitar `site.phases` (Diagnóstico, Planejamento, Execução, Avaliação) se bater com o alvo; imagens já existem em `src/assets/site/` (`consultoria-fases.jpg`, `fase-*.jpg`).
3. `ContratamosTalentosPage`: processo de contratação de talentos para clientes (etapas + benefícios + CTA `/contato`).
4. Testes: `<h1>` + CTA.

**Commit:** `feat(spa): paginas Etapas do Projeto e Contratamos Talentos`

---

### Task 11 — Camada de serviço do blog + sanitização  `[TDD]`

**Objetivo:** serviço híbrido (WP REST API runtime + fallback estático + cache) e sanitizador de HTML do WP.

**Arquivos:**

- `apps/rh_spa/src/services/posts.service.ts` (novo)
- `apps/rh_spa/src/services/posts.service.test.ts` (novo)
- `apps/rh_spa/src/lib/sanitize.ts` (novo) + `sanitize.test.ts`
- `apps/rh_spa/src/data/posts.types.ts` (novo)
- `apps/rh_spa/.env` (adicionar `VITE_WP_API_URL`)

**Passos:**

1. **RED — teste do sanitizador:**
   - `sanitizeHtml('<p>ok</p><script>alert(1)</script>')` → sem `<script>`.
   - remove `on*` handlers e `javascript:` em `href`; preserva `style` inline (o WP usa).
   - preserva estrutura tipica de post (`h2`, `p`, `strong`, `img`, `ul/li`).
2. **GREEN — sanitizador** sem dependências novas: allowlist de tags/atributos, parsing com `DOMParser` (disponível no jsdom e no browser).
3. **RED — teste do serviço** (`posts.service.test.ts`, `vi.stubGlobal('fetch', …)`):
   - API responde → usa a resposta (mapeia para `PostSummary`).
   - API rejeita → cai para o fallback estático (import de `src/data/posts/*.json`).
   - timeout (`AbortSignal.timeout(5000)`) → fallback.
   - cache por sessão (segunda chamada não refaz o fetch).
   - `fetchPostBySlug('inexistente')` → `null`.
4. **GREEN — serviço:**
   ```ts
   const WP_API = import.meta.env.VITE_WP_API_URL || 'https://www.maistalent.com.br';
   // GET /wp-json/wp/v2/posts?per_page=100&page=N&_embed=1&status=publish
   // mapeia: slug, title.rendered, date, excerpt.rendered, content.rendered (sanitizado), coverUrl (_embedded['wp:featuredmedia'][0].source_url), categories (ids + nomes via /categories)
   ```
5. `posts.types.ts`: `PostSummary { slug, title, date, excerpt, coverUrl?, categories[] }`, `PostFull extends { content }`.

**Commit:** `feat(spa): servico hibrido de posts e sanitizador de HTML`

---

### Task 12 — Script `sync:posts` + fallback estático

**Objetivo:** gerar o fallback versionado do blog (build offline-safety).

**Arquivos:**

- `apps/rh_spa/scripts/sync-posts.mjs` (novo)
- `apps/rh_spa/package.json` (script)
- `apps/rh_spa/src/data/posts/posts.json`, `categories.json` (gerados, versionados)

**Passos:**

1. Adicionar `"sync:posts": "node scripts/sync-posts.mjs"` no `package.json` do `rh_spa`.
2. Script (Node puro, sem deps):
   - `WP_API = process.env.VITE_WP_API_URL || 'https://www.maistalent.com.br'`
   - paginar `GET /wp-json/wp/v2/posts?per_page=100&page=N&_embed=1&status=publish` até esgotar (`X-WP-TotalPages`).
   - extrair `slug, title, date, excerpt, content, coverUrl, categories`.
   - categorias: `GET /wp-json/wp/v2/categories?per_page=100&hide_empty=true` → `{ id, slug, name }`.
   - gravar `src/data/posts/posts.json` e `categories.json`; imprimir `N posts, M categorias`.
   > O sanitizador fica **só no runtime da SPA** (o script grava HTML cru; sanitização sempre antes do render) — evita dependência nova no script.
3. Rodar uma vez e **versionar os JSONs**:
   ```bash
   npm run sync:posts -w rh-consulting
   ```

**Critério de aceite:** `posts.json` tem ≥ 1 post; `npm run typecheck -w rh-consulting` verde.
**Commit:** `feat(spa): script sync:posts e fallback estatico do blog`

---

### Task 13 — `ArtigosPage` + `ArtigoDetalhePage`  `[TDD]`

**Objetivo:** blog completo (listagem, filtro por categoria, página de post).

**Arquivos:**

- `apps/rh_spa/src/pages/public/ArtigosPage.tsx`
- `apps/rh_spa/src/pages/public/ArtigoDetalhePage.tsx`
- `apps/rh_spa/src/components/site/ArticleCard.tsx` (novo) + `Breadcrumbs.tsx` (novo)
- testes das duas páginas

**Passos:**

1. **RED — testes:**
   - `ArtigosPage`: com `fetchPosts` mockado p/ 2 posts → 2 cards; com falha de fetch → ainda renderiza cards (fallback).
   - `ArtigoDetalhePage`: slug inexistente → mensagem "não encontrado" (ou redirect p/ `/artigos`); slug existente → `<h1>` = título, data formatada, conteúdo sanitizado (`document` não contém `<script>`).
2. **GREEN:**
   - `ArtigosPage`: `<SEO title="Artigos" …>`, `SectionTitle`, grid de `ArticleCard` (imagem, data, título, excerpt), filtro por categoria (se `categories.json` tiver > 1), loading (skeleton) e empty state.
   - `ArtigoDetalhePage`: `Breadcrumbs` (Home / Artigos / título) com `aria-label` + `BreadcrumbList` JSON-LD; data-box estilo alvo (dia grande + mês, borda direita `bg-site-accent`); `dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}`; `<SEO type="article" publishedAt={date} jsonLd={Article}>`; link de volta p/ `/artigos`.
   - `ArticleCard`/`Breadcrumbs` em `src/components/site/` com testes curtos.

**Commit:** `feat(spa): blog (listagem, filtro por categoria e pagina de post)`

---

## FASE D — Test (unit + Playwright + parity)

### Task 14 — Habilitar vitest (faltando)

**Objetivo:** `npm run test -w rh-consulting` roda sem quebrar.

**Arquivos:**

- `apps/rh_spa/src/test-setup.ts` (novo — referenciado pelo `vite.config.ts` e **inexistente**)
- `apps/rh_spa/package.json` (script `test`)

**Passos:**

1. `src/test-setup.ts`: importar `@testing-library/jest-dom/vitest` (já é devDependency).
2. Adicionar no `package.json`: `"test": "vitest run"`, `"test:watch": "vitest"`.
3. Rodar `npm run test -w rh-consulting` — todos os testes escritos nas tasks 5–13 devem passar.

**Verificação:** `npm run test -w rh-consulting` verde.
**Commit:** `fix(spa): habilita vitest (test-setup + script)`

---

### Task 15 — Setup do Playwright + specs

**Objetivo:** testes E2E das jornadas principais.

**Arquivos:**

- `apps/rh_spa/playwright.config.ts` (novo)
- `apps/rh_spa/e2e/navigation.spec.ts`, `contact-form.spec.ts`, `blog.spec.ts`, `not-found.spec.ts` (novos)
- `apps/rh_spa/package.json` (dep `@playwright/test`, script `test:e2e`)

**Passos:**

1. Instalar: `npm i -D @playwright/test -w rh-consulting` + `npx playwright install chromium`.
2. `playwright.config.ts`:
   ```ts
   import { defineConfig } from '@playwright/test';
   export default defineConfig({
     testDir: './e2e',
     timeout: 30_000,
     use: { baseURL: 'http://localhost:5173', trace: 'on-first-retry' },
     webServer: { command: 'npm run dev', url: 'http://localhost:5173', reuseExistingServer: true, timeout: 60_000 },
   });
   ```
3. `package.json`: `"test:e2e": "playwright test"`.
4. **Specs (todos herméticos — interceptar rede com `page.route(...)`):**
   - `navigation.spec.ts`: visitar `/`, `/sobre`, `/servicos`, `/mentoria-de-carreira`, `/em-busca-de-recolocacao`, `/para-clientes/etapas-do-projeto`, `/para-clientes/contratamos-talentos`, `/artigos`, `/contato` → `response.status() === 200` e `<h1>` visível. `/rota-invalida` → texto de 404.
   - `contact-form.spec.ts`: rota `**/contact**` → sucesso (mensagem); resposta 400 → `role="alert"`.
   - `blog.spec.ts`: rota `**/wp-json/wp/v2/posts**` → 200 com fixture → listagem renderiza; rota `abort()` → fallback estático renderiza.
   - `not-found.spec.ts`: 404 + link "Voltar para a Home".
5. `test-results/` e `playwright-report/` no `.gitignore`.

**Verificação:** `npm run test:e2e -w rh-consulting` verde.
**Commit:** `test(spa): Playwright com specs de navegacao, formularios e blog`

---

### Task 16 — Relatório de paridade (`replica/parity-report.txt`)

**Objetivo:** medir cobertura recon × implementação.

**Passos:**

1. Garantir que `features.csv` está com o `status` final real.
2. Rodar: `python3 /tmp/opencode/replica-skill/replica-diff/parity.py replica/features.csv > replica/parity-report.txt`
   > Conferir a assinatura real da ferramenta após o clone (Task 1).
3. **Gate:** todos os `must` em `done`; qualquer `must` pendente → abrir task de correção antes do preflight.
4. Preencher `replica/test-plan.md` (matriz feature × teste) e `replica/bug-report.md` (achados abertos + severidade).

**Commit:** `docs(replica): relatorio de paridade, test-plan e bug-report`

---

## FASE E — Brand

### Task 17 — Sweep de marca + `brand-checklist.md`

**Objetivo:** garantir que **nenhum conteúdo de terceiros** (smaMind, Advocacia, outras marcas) vazou para o clone.

**Arquivos:** `replica/brand-checklist.md` (novo)

**Passos:**

1. Rodar o sweep: `python3 /tmp/opencode/replica-skill/replica-brand/sweep.py apps/rh_spa/src` (ajustar ao caminho real pós-clone).
2. Procurar manualmente: `SmMind`, `smmind`, `RH Consultoria`, `advocacia`, `Campinas`, `Guaxupé`, `Poços de Caldas` (defaults antigos do `SEO.tsx`).
3. `brand-checklist.md`: nome "Mais Talent" consistente (site, `SEO.name`, `site.name`, títulos); logo/variantes (`logo-maistalent.png`) no header/footer/login; paleta `#7cd8d0` + neutros; fonte `Hind`; tom de voz das páginas novas (transcrito do alvo); **não há rebrand** (item N/A com justificativa).
4. Corrigir qualquer achado.

**Critério de aceite:** sweep sem achados; grep limpo.
**Commit:** `docs(replica): auditoria de marca + brand-checklist`

---

## FASE F — Launch (SEO, sitemap, redirects)

### Task 18 — SEO on-page + sitemap/robots

**Arquivos:**

- `apps/rh_spa/public/robots.txt` (novo)
- `apps/rh_spa/scripts/generate-sitemap.mjs` (novo)
- páginas públicas (meta por rota)

**Passos:**

1. Cada página pública já tem `<SEO>` (Task 7 + tasks novas): `title`, `description` (≤ 160), `canonical`, `image`.
2. JSON-LD: `Organization` na Home; `Article` no post; `BreadcrumbList` no `Breadcrumbs` (Task 13).
3. `public/robots.txt`:
   ```
   User-agent: *
   Allow: /
   Disallow: /dashboard
   Disallow: /login
   Sitemap: https://www.maistalent.com.br/sitemap.xml
   ```
4. `scripts/generate-sitemap.mjs`: rotas fixas públicas (11) + `/artigos/<slug>` de `posts.json` com `<lastmod>` = date; `SITE_URL = process.env.SITE_URL || 'https://www.maistalent.com.br'`; grava em `dist/`.
   - `package.json` build: `"build": "tsc -b && vite build && node scripts/generate-sitemap.mjs"`.

**Critério de aceite:** `npm run build -w rh-consulting` gera `dist/sitemap.xml` com as 11 rotas + N posts; `dist/robots.txt` existe.
**Commit:** `feat(seo): sitemap, robots.txt e metadados por pagina`

---

### Task 19 — Mapa de redirects + checklist de launch

**Arquivos:**

- `replica/launch/redirects.htaccess` (novo)
- `replica/launch/checklist.md` (novo)

**Passos:**

1. Mapeamento antigo (WP) → novo (SPA) — para `.htaccess` do Apache da Hostinger:
   ```apache
   RewriteEngine On
   # WP → SPA
   RedirectMatch 301 ^/sobre-nos/?$ /sobre
   RedirectMatch 301 ^/contato/?$ /contato
   RedirectMatch 301 ^/portfolio/mentoria-de-carreira/?$ /mentoria-de-carreira
   RedirectMatch 301 ^/em-busca-de-recolocacao/?$ /em-busca-de-recolocacao
   RedirectMatch 301 ^/etapas-do-projeto/?$ /para-clientes/etapas-do-projeto
   RedirectMatch 301 ^/contratamos-talentos/?$ /para-clientes/contratamos-talentos
   RedirectMatch 301 ^/category/artigos/?$ /artigos
   # posts do WP: /<slug>/ → /artigos/<slug>  (gerar a lista em replica/launch/post-redirects.htaccess)
   # SPA fallback
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.html [L]
   ```
2. Gerar `post-redirects.htaccess` a partir de `posts.json` (script de 15 linhas, opcional `--redirects` no `generate-sitemap.mjs`).
3. `launch/checklist.md`: `SITE_URL`, título/description por rota, canonical única (sem `www` duplo), testar `curl -I` dos redirects em staging.

**Commit:** `docs(replica): mapa de redirects e checklist de launch`

---

## FASE G — Deploy (preflight + Hostinger)

### Task 20 — Preflight (`replica/preflight.md`)

**Arquivo:** `replica/preflight.md` (checklist com checkbox)

```md
- [ ] lint/typecheck/build verdes (turbo)
- [ ] vitest verde
- [ ] Playwright verde
- [ ] parity: 100% dos must (parity-report.txt)
- [ ] bug-report: sem S1/S2 abertos
- [ ] sweep de marca limpo
- [ ] sitemap.xml gerado e acessível
- [ ] redirects testados em staging
- [ ] .env de produção definido (VITE_API_URL, VITE_WP_API_URL, DB_*, SMTP_*)
- [ ] build da SPA copiado para a Hostinger
- [ ] processo Node do rh_api no ar (PM2/Hostinger Node)
- [ ] DNS apontando para a Hostinger
- [ ] site antigo mantido até o preflight passar (sem downtime)
```

**Gate:** nenhum item pendente antes de publicar.

---

### Task 21 — Deploy Hostinger

**Arquivo:** `replica/launch/checklist.md` (seção de publicação)

**Passos documentados no checklist:**

1. **SPA:** `npm run build -w rh-consulting` → upload de `dist/` para `public_html/` (ou subdiretório) via FTP/File Manager.
2. **`.htaccess`:** conteúdo de `replica/launch/redirects.htaccess` + `post-redirects.htaccess` no diretório da SPA (com fallback p/ `index.html`).
3. **`rh_api`:** processo Node (PM2 ou serviço Node da Hostinger) com `.env` de produção (`DB_*`, `SMTP_*`, `VITE_API_URL` apontando para o domínio).
4. **DNS:** apontar domínio para a Hostinger **após** o preflight; manter o site antigo (smmind.com.br) até a validação.
5. **Validação pós-deploy:** `curl -I` de 3 rotas antigas (redirect 301), `/artigos` (200), form de contato (mensagem de sucesso real), `sitemap.xml`.

**Commit:** `docs(replica): preflight e checklist de deploy Hostinger`

---

## Resumo dos gates de verificação

Após **cada** task:

```bash
npx turbo run lint typecheck build --filter=rh-consulting
npm run test -w rh-consulting            # a partir da Task 14
```

Ao fim de cada **fase**:

```bash
npm run test:e2e -w rh-consulting        # a partir da Fase D
python3 /tmp/opencode/replica-skill/replica-brand/sweep.py apps/rh_spa/src   # Fase E
```

Antes do **deploy**: Task 20 inteira (o preflight).

---

## Fora do escopo (não fazer)

- Rebrand / rename da marca
- Auditar ou alterar telas de auth e `/dashboard` (exceto garantir que continuam funcionando)
- Comentários, busca e shortcodes do WordPress
- Listing em App Store / Google Play
- Testes de unidade além dos definidos (vitest + Playwright)
- Criar conteúdo novo para o blog
- Alterar `apps/rh_api` (só verificação de contrato)

---

## Riscos conhecidos

| Risco | Mitigação |
|---|---|
| 406 no curl da home do alvo | Usar `webfetch` ou UA de navegador; documentar em `recon-notes.md` |
| Playwright precisa de browser | `npx playwright install chromium` na Task 15; specs herméticos (sem rede real) |
| Testes E2E sem backend | Interceptação total de rede (`page.route`) — nenhum spec depende de `rh_api`/WP |
| WP muda de tema/conteúdo | `recon.md` documenta o snapshot; o diff estrutural é a base |
| `dangerouslySetInnerHTML` no blog | sanitizador com allowlist (Task 11) + teste |
| Escopo crescente | Cadeia fixada na spec; parar ao fim de uma fase deixa software funcionando |
