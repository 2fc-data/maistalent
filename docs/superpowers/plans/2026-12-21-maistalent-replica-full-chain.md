# Plano — Mais Talent: cadeia replica-skill completa (recon → build → test → launch → deploy)

**Spec:** `docs/superpowers/specs/2026-12-21-maistalent-replica-audit-design.md` (aprovada)
**Data:** 2026-12-21
**Escopo:** `apps/rh_spa` (principal) + artefatos em `replica/` + verificação pontual em `apps/rh_api`
**Fidelidade:** estrutural + funcional (sem comparação de pixel)

> **Nota de escopo (skill `writing-plans`):** a spec cobre várias fases, mas elas são estritamente sequenciais e
> cada fase deixa o site funcionando e testável. Por isso existe **um único plano**, com fases claramente
> delimitadas. Se for interrompido, pare no fim de uma fase: a Fase 4 já entrega um site completo e
> verificável; as Fases 5–7 são qualificação (E2E, SEO, marca, deploy).

---

## 0. Contexto que quem executa precisa saber

### 0.1 Monorepo

```
app/                        # raiz (npm workspaces + Turborepo)
├── apps/rh_spa/            # Vite + React 19 + TS + Tailwind v4 + shadcn/ui  → package name: "rh-consulting"
├── apps/rh_api/            # NestJS + MySQL/Sequelize (auth, contact já existem)
├── docs/superpowers/       # specs e plans
└── replica/                # artefatos desta cadeia (será criado)
```

Comandos de verificação (rodar na raiz):

```bash
npx turbo run lint typecheck build --filter=rh-consulting   # gate de código
npm run test -w rh-consulting                                # unitários (vitest)
npm run test:e2e -w rh-consulting                            # Playwright
```

Convenções:

- Alias `@` → `src` (definido em `vite.config.ts` e `tsconfig`).
- Tailwind v4 **CSS-first**: tokens em `src/index.css` via `@theme inline`. Não há `tailwind.config`.
- Componentes shadcn/ui em `src/components/ui/`. Componentes do site em `src/components/site/`.
- Páginas públicas em `src/pages/public/`, montadas por `PublicLayout` (`TopBar` + `Header` + `Footer`).
- Licença/copyright no topo dos arquivos novos: ver cabeçalho de `src/App.tsx`.

### 0.2 Estado atual (verificado, não presumido)

| Item | Estado |
|---|---|
| Páginas públicas | `HomePage`, `SobrePage`, `ServicosPage`, `ServicoDetalhePage`, `ContatoPage` |
| Rotas (`src/App.tsx` L33–48) | `/`, `/sobre`, `/servicos`, `/servicos/:slug`, `/contato`, auth (`/login`, `/new-password`, `/confirm-email`, `/auth/callback`), `/dashboard` |
| `SEO.tsx` | Existe, **só usado nas telas de auth**. Defaults errados: nome "RH Consultoria" e descrição de escritório de **advocacia** |
| `HelmetProvider` | Já montado em `App.tsx` |
| Testes unitários | **Nenhum.** `vite.config.ts` referencia `src/test-setup.ts` que **não existe**; não há script `test` no `package.json` |
| Playwright | Não instalado, sem config, sem specs |
| `POST /contact` | Existe no `rh_api` (`ContactDto`: `name`, `email`, `subject`, `message` obrigatórios; `phone`, `company` opcionais) |
| `POST /contact/relocation` | Existe no `rh_api` (`RelocationDto`) — **sem consumo na SPA** |
| Blog | Não existe |

### 0.3 Bugs confirmados na leitura do código (entram no `replica/audit.md`)

1. **`ContatoPage` nunca envia `subject`** → `ContactDto` valida e retorna **400**. O form original do alvo tem `your-subject` (`Assunto*`).
2. **`Header.navItems` aponta para rotas inexistentes**: `/servicos/mentoria-de-carreira`, `/servicos/recolocacao-profissional`, `/servicos/para-empresas`, `/blog`.
3. **`SEO` nunca usado nas páginas públicas** + defaults de outra empresa (advocacia).
4. **`src/test-setup.ts` inexistente** referenciado pelo `vite.config.ts` → `vitest` quebra ao rodar.
5. **Sem script `test`** no `apps/rh_spa/package.json` → `turbo run test` falha na raiz.
6. **Endpoint `POST /contact/relocation` órfão** (nenhum form na SPA).
7. **Inconsistência de marca:** `Header` diz "18 anos de expertise", `site.ts` diz "15+ anos de experiência".

### 0.4 Tokens do tema original (extraídos de `wp-content/uploads/rftr-style-custom.css`)

Valores reais do site alvo — usar como fonte da verdade em `replica/design/tokens.json`:

| Token | Valor | Uso |
|---|---|---|
| `--color-site-accent` | `#7cd8d0` | links hover, títulos de widget do footer, badges, underline do menu, botão gradiente. Variante `#81d8d0` também aparece no HTML — **padronizar em `#7cd8d0`** |
| `--color-site-nav` | `#000000` | barra de navegação; texto `#ffffff` |
| `--color-site-footer` | `#242424` | footer; copyright `#131313`; links `#b2b2b2` → hover accent |
| `--color-site-body` | `#727272` | texto corrido |
| `--color-site-heading` | `#383838` | h1–h6 |
| `--color-site-link` | `#545454` → hover `#333333` | âncoras no conteúdo |
| `--color-site-border` | `#e6e6e6` | bordas globais |
| `--color-site-topbar` | `#ededed` (fundo), texto `#727272` | top bar |
| `--color-site-button` | `#2F2F2F` bg, texto `#ffffff` | botões padrão |
| `--color-site-breadcrumb` | `#efefef` bg, texto `#898989` | breadcrumb |
| `--color-site-404` | `#23618e` bg, título `#ffffff`, caption `#c3e7ff` | 404 |
| `--color-site-pagination-active` | `#190000` | paginação (vinho) |
| `--font-site` | **Hind** (400/500/600/700) | corpo, títulos e menu |
| `--font-site-quote` | **Droid Serif** | citações |
| Escala tipográfica | body 15px/1.7 · h1 52 · h2 48 · h3 36 · h4 28 · h5 22 · h6 18 · menu 14px/600/uppercase | |
| Container | `1180px` (header/topbar `1140px`) | |
| Título de página | fundo `consultoria-rio-preto-contato.jpg` (já em `src/assets/site/`), overlay preto, título branco, 55px, **sem uppercase** | |

> **Regra de escopo do visual:** os tokens do site institucional são aplicados às páginas públicas.
> As telas de auth/dashboard (teal/OKLCH) **não são tocadas**.

---

## FASE 0 — Recon e auditoria (só leitura + docs)

### Task 1 — Setup do replica-skill e esqueleto de `replica/`

**Objetivo:** trazer as ferramentas do replica-skill para a máquina e criar a estrutura de artefatos.

**Passos:**

1. Clonar o skill (não versionar o clone):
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
3. Conferir que as ferramentas rodam (stdlib only, sem dependências):
   ```bash
   python3 /tmp/opencode/replica-skill/replica-diff/parity.py --help || true
   python3 /tmp/opencode/replica-skill/replica-brand/sweep.py --help || true
   ```
   > Os caminhos internos exatos do repo devem ser confirmados no clone (`find /tmp/opencode/replica-skill -name '*.py'`).

**Verificação:** estrutura criada; ferramentas localizadas.
**Commit:** `chore(replica): setup do replica-skill e esqueleto de artefatos`

---

### Task 2 — Recon do site alvo

**Objetivo:** mapear o site alvo em `replica/recon.md` + `features.csv` + `recon-notes.md`.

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

> **Bloqueio conhecido:** o servidor devolve `406 Not Acceptable` para `curl` sem User-Agent e também para a home.
> Usar `webfetch` ou `curl -A "Mozilla/5.0 ..."` (funciona para páginas internas). Registrar em `recon-notes.md`.

**Conteúdo de `recon.md`** (uma seção por página):

- Estrutura: TopBar (telefone `+55 (17) 99719-7078`, `Seg–Sex 9:00–18:00`, redes) → logo → menu → conteúdo → footer.
- Menu exato (confirmado no HTML do alvo):
  `Home · Sobre Nós · Serviços · Mentoria de Carreira · Em busca de recolocação · Para Clientes ▾ (Etapas do Projeto | Contratamos Talentos) · Artigos · Contato`.
- Seções por página (home: slider, destaques de serviço, estatísticas, parceiros, recolocação, CTA).
- Estados: menu mobile (hamburger `realfactory-mobile-button-hamburger`), slide ativo, dropdown aberto, form vazio/preenchindo/erro/sucesso, link ativo, breadcrumb.
- Form de contato do alvo: `your-name*`, `your-email*`, `your-subject*`, `your-message*` (+ bio "Liriani Guardiano").
- Blog: listagem em `/category/artigos/`, post individual com data-box (dia grande + mês), meta (autor/categoria), excerpt, "leia mais".

**Conteúdo de `features.csv`** (cabeçalho exato):

```csv
feature,page,priority,status,notes
Menu "Para Clientes" com dropdown,todas,must,pending,dois subitens no original
...
```

`priority` ∈ `must|should|could`; `status` ∈ `pending|partial|done` (começar tudo em `pending` exceto o que já existe na SPA, marcado `done`/`partial`).

**`recon-notes.md`:** escopo, fora de escopo (auth/dashboard/comentários/busca), bloqueio 406, decisões do usuário (fidelidade estrutural, blog híbrido, Hostinger).

**Verificação:** 3 arquivos preenchidos; ≥ 40 linhas em `features.csv`; toda rota nova do plano existe no `features.csv`.
**Commit:** `docs(replica): recon do site alvo (recon.md, features.csv, recon-notes.md)`

---

### Task 3 — Auditoria: recon × código atual

**Objetivo:** gerar `replica/audit.md` priorizado.

**Passos:**

1. Para cada linha de `features.csv`, localizar o código correspondente em `apps/rh_spa/src/` e marcar o status real.
2. Escrever `replica/audit.md` com a tabela:

   ```md
   | # | Severidade | Achado | Evidência (arquivo:linha) | Correção |
   |---|---|---|---|---|
   | 1 | S1 | ContatoPage não envia `subject` → 400 | src/pages/public/ContatoPage.tsx:19 | Task 7 |
   ```
   - **S1** = página/fluxo ausente ou quebrado · **S2** = seção faltando/divergente · **S3** = detalhe
3. Incluir os 7 bugs da Seção 0.3.

**Verificação:** todo item `must` do `features.csv` tem achado no `audit.md` (mesmo que "OK").
**Commit:** `docs(replica): auditoria recon x implementacao`

---

## FASE 1 — Fundação (harness de teste, tokens, SEO)

### Task 4 — Ligar o harness de testes unitários  `[TDD]`

**Objetivo:** `npm run test -w rh-consulting` passa a rodar (hoje quebra).

**Passos (na ordem):**

1. **RED:** criar `src/test-setup.ts`:
   ```ts
   import '@testing-library/jest-dom/vitest';
   ```
2. Adicionar em `apps/rh_spa/package.json` → `scripts`:
   ```json
   "test": "vitest run",
   "test:watch": "vitest",
   "test:e2e": "playwright test"
   ```
3. Escrever o primeiro teste (sanidade): `src/data/site.test.ts`
   ```ts
   import { describe, it, expect } from 'vitest';
   import { site } from './site';

   describe('site', () => {
     it('expoe logo, nome e contatos', () => {
       expect(site.logo).toBeTruthy();
       expect(site.name).toBeTruthy();
       expect(site.phone).toMatch(/\d/);
       expect(site.email).toContain('@');
     });
   });
   ```
4. Rodar: `npm run test -w rh-consulting` → verde.

**Verificação:** `npm run test -w rh-consulting` passa; `npx turbo run lint typecheck --filter=rh-consulting` passa.
**Commit:** `test(spa): habilita vitest com test-setup e teste de sanidade`

---

### Task 5 — Tokens do tema original

**Objetivo:** paleta/tipografia do alvo disponíveis como utilitários Tailwind, sem quebrar as telas de auth.

**Arquivos:** `apps/rh_spa/src/index.css`, `replica/design/tokens.json`

**Passos:**

1. Escrever `replica/design/tokens.json` com a tabela da Seção 0.4 (JSON puro, com `source` apontando para a URL do CSS).
2. Em `src/index.css`, **fora** do bloco `@theme inline` atual (que serve as telas auth), adicionar um namespace próprio:

   ```css
   /* ===== Site institucional (tokens extraídos do tema original — ver replica/design/tokens.json) ===== */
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

   > Tailwind v4: `@theme` (não `inline`) **emite** as variáveis e gera as utilidades `bg-site-accent`,
   > `text-site-heading`, `font-site`, etc.
3. Carregar as fontes: adicionar no `index.html` o `<link>` do Google Fonts para `Hind:wght@400;500;600;700` e `Droid+Serif:ital@0;1`.
4. Aplicar `font-site` ao wrapper do `PublicLayout` (não ao `<body>`, para preservar auth):
   ```tsx
   <div className="flex min-h-screen flex-col font-site">
   ```
5. **Não** alterar as variáveis OKLCH existentes.

**Teste:** `src/index.css.test.ts` não faz sentido (CSS). Em vez disso, teste de contrato em `src/layouts/PublicLayout.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { PublicLayout } from './PublicLayout';

describe('PublicLayout', () => {
  it('usa a fonte do site institucional', () => {
    render(<MemoryRouter><PublicLayout /></MemoryRouter>);
    expect(screen.getByRole('navigation').closest('div')).toHaveClass('font-site');
  });
});
```
> Se o seletor não estiver estável, assertar simplesmente que o componente renderiza sem erro e que
> `document.querySelector('.font-site')` não é `null`.

**Verificação:** `npm run test -w rh-consulting` verde; `npx turbo run build --filter=rh-consulting` verde.
**Commit:** `feat(spa): tokens de design do tema original (paleta, Hind, escala)`

---

### Task 6 — Corrigir o componente `SEO`  `[TDD]`

**Objetivo:** `SEO.tsx` fala em nome da Mais Talent e aceita o que o blog precisa.

**Arquivo:** `apps/rh_spa/src/components/SEO/SEO.tsx`

**Passos:**

1. **RED:** `src/components/SEO/SEO.test.tsx`
   ```tsx
   import { render } from '@testing-library/react';
   import { HelmetProvider } from 'react-helmet-async';
   import { describe, it, expect } from 'vitest';
   import { SEO } from './SEO';

   const wrap = (ui: React.ReactNode) => <HelmetProvider>{ui}</HelmetProvider>;

   describe('SEO', () => {
     it('usa o nome da marca por padrao', () => {
       render(wrap(<SEO title="Sobre Nós" />));
       expect(document.title).toContain('Mais Talent');
       expect(document.title).not.toContain('RH Consultoria');
     });
     it('nao usa a descricao de advocacia por padrao', () => {
       render(wrap(<SEO />));
       expect(document.querySelector('meta[name="description"]')?.getAttribute('content'))
         .not.toContain('Advocacia');
     });
     it('renderiza canonical absoluta e OG quando informados', () => {
       render(wrap(<SEO title="X" canonical="/sobre" description="d" image="/og.png" />));
       expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href'))
         .toBe('https://www.maistalent.com.br/sobre');
       expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content'))
         .toContain('/og.png');
     });
     it('aceita JSON-LD', () => {
       render(wrap(<SEO title="X" jsonLd={{ '@context': 'https://schema.org', '@type': 'Organization' }} />));
       expect(document.querySelector('script[type="application/ld+json"]')).not.toBeNull();
     });
   });
   ```
2. **GREEN:** reescrever o componente:
   - `name = 'Mais Talent'`
   - `siteUrl = 'https://www.maistalent.com.br'` (domínio de produção; sem `www` só se o DNS confirmar — usar `www` pois é como o alvo serve)
   - `defaultDescription` = texto institucional da Mais Talent (recrutamento, seleção, treinamento e consultoria de RH em São José do Rio Preto)
   - novas props: `image?`, `jsonLd?: Record<string, unknown>`, `publishedAt?`, `type` já existe
   - manter `robots` e o comportamento de título `${title} | ${name}`
3. Rodar os testes.

**Verificação:** `npm run test -w rh-consulting` verde.
**Commit:** `fix(spa): SEO com marca, dominio e suporte a JSON-LD/OG image`

---

## FASE 2 — Correção das páginas existentes

### Task 7 — Form de contato: bater com o `ContactDto` e com o alvo  `[TDD]`

**Objetivo:** `POST /contact` deixa de retornar 400; form igual ao do alvo.

**Arquivo:** `src/pages/public/ContatoPage.tsx`

**Passos:**

1. **RED:** `src/pages/public/ContatoPage.test.tsx`
   ```tsx
   import { render, screen } from '@testing-library/react';
   import userEvent from '@testing-library/user-event';
   import { describe, it, expect, vi, beforeEach } from 'vitest';
   import { ContatoPage } from './ContatoPage';

   const fetchMock = vi.fn();

   describe('ContatoPage', () => {
     beforeEach(() => {
       fetchMock.mockReset();
       vi.stubGlobal('fetch', fetchMock);
     });

     it('renderiza os 4 campos do formulario original', () => {
       render(<ContatoPage />);
       expect(screen.getByPlaceholderText(/nome/i)).toBeInTheDocument();
       expect(screen.getByPlaceholderText(/e-?mail/i)).toBeInTheDocument();
       expect(screen.getByPlaceholderText(/assunto/i)).toBeInTheDocument();
       expect(screen.getByPlaceholderText(/mensagem/i)).toBeInTheDocument();
     });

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

     it('mostra estado de sucesso apos resposta ok', async () => {
       fetchMock.mockResolvedValue({ ok: true });
       render(<ContatoPage />);
       await userEvent.type(screen.getByPlaceholderText(/nome/i), 'Maria');
       await userEvent.type(screen.getByPlaceholderText(/e-?mail/i), 'm@e.com');
       await userEvent.type(screen.getByPlaceholderText(/assunto/i), 'A');
       await userEvent.type(screen.getByPlaceholderText(/mensagem/i), 'B');
       await userEvent.click(screen.getByRole('button', { name: /enviar|fale|contato/i }));
       expect(await screen.findByText(/mensagem enviada|obrigado|sucesso/i)).toBeInTheDocument();
     });

     it('mostra erro quando a API falha', async () => {
       fetchMock.mockResolvedValue({ ok: false, status: 400, json: async () => ({ message: ['Assunto é obrigatório'] }) });
       render(<ContatoPage />);
       await userEvent.type(screen.getByPlaceholderText(/nome/i), 'Maria');
       await userEvent.type(screen.getByPlaceholderText(/e-?mail/i), 'm@e.com');
       await userEvent.type(screen.getByPlaceholderText(/assunto/i), 'A');
       await userEvent.type(screen.getByPlaceholderText(/mensagem/i), 'B');
       await userEvent.click(screen.getByRole('button', { name: /enviar|fale|contato/i }));
       expect(await screen.findByRole('alert')).toHaveTextContent(/obrigat|erro|tente/i);
     });
   });
   ```
2. **GREEN:** alterar `ContatoPage`:
   - estado: `{ name, email, subject, message }` (**remover `phone`/`company`**, que o alvo não tem e o DTO torna opcionais — assim o payload é idêntico ao form original)
   - placeholder `Nome*`, `E-mail*`, `Assunto*`, `Mensagem*` (mesmos do alvo)
   - `if (!res.ok)` → extrair `message` do corpo e setar `error` (hoje o `catch` é silencioso — isso é o bug)
   - usar `api` de `@/services/api` em vez de `fetch` cru com `import.meta.env.VITE_API_URL`
   - estados de UI: `loading` (botão desabilitado + texto "Enviando…"), `submitted` (mensagem de sucesso + botão "Enviar outra mensagem"), `error` (`role="alert"`)
3. Verificar manualmente com o backend no ar: `curl -X POST localhost:3000/contact -H 'content-type: application/json' -d '{"name":"a","email":"a@b.c","subject":"s","message":"m"}'` → 200.

**Verificação:** teste verde; `npx turbo run lint typecheck build --filter=rh-consulting` verde.
**Commit:** `fix(spa): formulario de contato alinhado ao ContactDto e ao site original`

---

### Task 8 — Menu: rotas corretas + dropdown "Para Clientes"  `[TDD]`

**Objetivo:** `Header` navega para as rotas que existirão e reproduz o menu do alvo.

**Arquivo:** `src/components/site/Header.tsx`

**Passos:**

1. **RED:** `src/components/site/Header.test.tsx`
   ```tsx
   import { render, screen } from '@testing-library/react';
   import { MemoryRouter } from 'react-router-dom';
   import { describe, it, expect } from 'vitest';
   import { Header } from './Header';

   const renderHeader = () => render(<MemoryRouter initialEntries={['/']}><Header /></MemoryRouter>);

   describe('Header', () => {
     it('aponta para rotas que existem', () => {
       renderHeader();
       const hrefs = screen.getAllByRole('link').map(a => a.getAttribute('href'));
       expect(hrefs).toContain('/mentoria-de-carreira');
       expect(hrefs).toContain('/em-busca-de-recolocacao');
       expect(hrefs).toContain('/artigos');
       expect(hrefs).not.toContain('/blog');
       expect(hrefs).not.toContain('/servicos/mentoria-de-carreira');
     });

     it('expoe o submenu de Para Clientes', () => {
       renderHeader();
       expect(screen.getByText('Etapas do Projeto')).toBeInTheDocument();
       expect(screen.getByText('Contratamos Talentos')).toBeInTheDocument();
     });

     it('destaca o item ativo', () => {
       render(<MemoryRouter initialEntries={['/sobre']}><Header /></MemoryRouter>);
       expect(screen.getByRole('link', { name: /sobre n[oó]s/i })).toHaveClass('text-[#81d8d0]');
     });
   });
   ```
2. **GREEN:** em `Header.tsx`:
   ```ts
   const navItems = [
     { label: 'Home', path: '/' },
     { label: 'Sobre Nós', path: '/sobre' },
     { label: 'Serviços', path: '/servicos' },
     { label: 'Mentoria de Carreira', path: '/mentoria-de-carreira' },
     { label: 'Em busca de recolocação', path: '/em-busca-de-recolocacao' },
     { label: 'Para Clientes', path: '/para-clientes', children: [
       { label: 'Etapas do Projeto', path: '/para-clientes/etapas-do-projeto' },
       { label: 'Contratamos Talentos', path: '/para-clientes/contratamos-talentos' },
     ]},
     { label: 'Artigos', path: '/artigos' },
     { label: 'Contato', path: '/contato' },
   ] as const;
   ```
   - Item com `children`: renderizar `<button>` (desktop) que abre no hover/foco/`aria-expanded`, e no mobile expandir inline (usar o mesmo padrão de estado já existente no componente).
   - `isActive` passa a considerar `location.pathname.startsWith(item.path)` (exceto `/`).
   - Trocar os literais `#81d8d0` por `text-site-accent` / `bg-site-accent` (Task 5).
   - `Para Clientes` com `path` não é rota de página própria — apontar o label para o primeiro filho ou renderizar como botão sem `Link`. **Decisão:** botão sem navegação (igual ao alvo, cujo item é `href="#"`).
3. Rodar os testes.

**Verificação:** verdes; build verde.
**Commit:** `fix(spa): menu com rotas corretas e dropdown Para Clientes`

---

### Task 9 — Rodapé: links corretos  `[TDD]`

**Arquivo:** `src/components/site/Footer.tsx`

1. **RED:** `Footer.test.tsx` — asserting:
   - link "Artigos" → `/artigos`
   - link "Mentoria de Carreira" → `/mentoria-de-carreira`
   - coluna "Para Empresas"/"Para Clientes" contém `/para-clientes/etapas-do-projeto` e `/para-clientes/contratamos-talentos`
   - nenhum link para rota inexistente (varrer todos os `Link` e comparar contra a lista de rotas de `App.tsx`)
2. **GREEN:** ajustar os arrays `candidateLinks`/`companyLinks` no `Footer` (e, se estiverem em `site.ts`, corrigir lá).

**Teste extra (vale para o projeto inteiro):** `src/routes.test.tsx` — declarar a lista de rotas públicas esperadas e garantir que nenhum `to`/`href` interno foge dela. Isso vira guarda contra regressão do bug 2.

**Commit:** `fix(spa): links do rodape apontando para as rotas reais`

---

## FASE 3 — Páginas novas

### Task 10 — Componentes reutilizáveis  `[TDD]`

**Objetivo:** criar os blocos que as 4 páginas novas compartilham, em `src/components/site/`.

| Componente | Responsabilidade | Teste |
|---|---|---|
| `SectionTitle.tsx` | título + subtítulo centralizado (padrão do alvo) | renderiza título e subtítulo |
| `ServiceCard.tsx` | card com imagem, título, descrição, link | o link aponta para `to` |
| `StatsCounter.tsx` | bloco de estatísticas (usa `site.statistics`) | renderiza os 4 valores |
| `PartnersCarousel.tsx` | carrossel de parceiros com navegação acessível | botões anterior/próximo têm `aria-label` |
| `CTABox.tsx` | bloco "Fale Conosco" com fundo `call-home.jpg` | link para `/contato` |
| `Breadcrumbs.tsx` | `Home / … / atual` com `aria-label="Breadcrumb"` + `BreadcrumbList` JSON-LD | último item é `aria-current="page"` |
| `ArticleCard.tsx` | card de post (imagem, data, título, excerpt) | renderiza título e formata a data |

- `ArticleCard` recebe `PostSummary` (Task 18) — criar o tipo em `src/services/posts.types.ts` junto.
- Padrão visual: usar tokens `site-*` da Task 5; container `max-w-[1180px]`.

**Arquivos:** `src/components/site/*.tsx` + `src/components/site/<nome>.test.tsx` (um por componente, curtos).
**Commit:** `feat(spa): componentes reutilizaveis do site (cards, stats, breadcrumb, CTA)`

---

### Task 11 — Rotas novas + página 404  `[TDD]`

**Arquivo:** `src/App.tsx`

1. **RED:** `src/App.test.tsx` (renderizar `<App />` com `MemoryRouter initialEntries` — se `App` criar o próprio Router, extrair `AppRoutes` para exportar e testar):
   ```tsx
   const rotas = [
     ['/mentoria-de-carreira', /mentoria/i],
     ['/em-busca-de-recolocacao', /recoloca[çc][ãa]o/i],
     ['/para-clientes/etapas-do-projeto', /etapas/i],
     ['/para-clientes/contratamos-talentos', /talentos/i],
     ['/artigos', /artigos/i],
     ['/rota-que-nao-existe', /404|p[aã]gina n[aã]o encontrada/i],
   ];
   it.each(rotas)('renderiza %s', async (rota, padrao) => { ... expect(await screen.findByText(padrao)) ... });
   ```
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
3. Criar **`NotFoundPage`** (pode ser criada aqui mesmo, com o conteúdo mínimo; o restante das páginas vem nas tasks seguintes — para não quebrar, criar stubs `export function MentoriaPage(){return null}` … e substituir nas tasks 12–14; **melhor:** criar as páginas de verdade nas tasks 12–14 e aqui só registrar as rotas com stubs mínimos que já renderizam o título).
   - **Decisão:** nas Tasks 12–14 cada página é criada; nesta task, criar as páginas com um `<h1>` provisório e substituir o conteúdo depois. O teste acima passa com isso.
4. `NotFoundPage`: fundo `bg-site-404`, `404` grande, título "PÁGINA NÃO ENCONTRADA", caption `text-site-404-caption`, botão "Voltar para a Home" (fiel ao `.realfactory-not-found-*` do tema).

**Commit:** `feat(spa): rotas novas, pagina 404 e stubs das paginas institucionais`

---

### Task 12 — `MentoriaPage`

**Fonte:** `https://www.maistalent.com.br/portfolio/mentoria-de-carreira/`

**Conteúdo (seções, na ordem do alvo):**

1. Hero/título de página (usar `consultoria-rio-preto-contato.jpg` como fundo + overlay — mesmo padrão das páginas existentes).
2. Introdução + o que é a mentoria.
3. Para quem é / benefícios (cards).
4. Como funciona (etapas numeradas — reaproveitar o padrão de `site.phases` se fizer sentido).
5. Bloco de depoimento (reusar `site.testimonials`).
6. `CTABox` → `/contato`.

**Passos:**

1. Conteúdo textual: extrair do HTML da página do alvo (via `webfetch`) e transcrever para `src/data/site.ts` (novo bloco `mentoria: { ... }`) — **não inventar texto**; se o alvo tiver texto escasso, usar o mínimo fiel.
2. Montar a página com os componentes da Task 10.
3. Teste: `MentoriaPage.test.tsx` — renderiza `<h1>` com o título e o CTA para `/contato`.

**Commit:** `feat(spa): pagina Mentoria de Carreira`

---

### Task 13 — `RecolocacaoPage` + formulário de recolocação

**Fonte:** `https://www.maistalent.com.br/em-busca-de-recolocacao/`

**Conteúdo:**

1. Hero/título.
2. Bloco explicativo do serviço de recolocação.
3. **Formulário** consumindo `POST /contact/relocation` (resolve o bug 6) com campos do `RelocationDto`: `name*`, `email*`, `phone`, `currentRole`, `targetArea`, `experience`.
4. `CTABox`.

**Passos:**

1. **RED:** `RecolocacaoPage.test.tsx` — campos presentes; submit envia `name`/`email`; sucesso exibe mensagem; erro exibe `role="alert"`. Reusar o padrão do teste da Task 7 (mesmo `vi.stubGlobal('fetch', ...)`).
2. **GREEN:** criar `src/components/site/RelocationForm.tsx` (form isolado, testável) e usá-lo na página. Payload:
   ```ts
   await api.post('/contact/relocation', { name, email, phone, currentRole, targetArea, experience });
   ```
   Estados: `idle | loading | success | error` (mesmo contrato da Task 7).
3. Confirmar contrato com o DTO: `RelocationDto` **não tem** `message` — não enviar campos extras.

**Commit:** `feat(spa): pagina Em Busca de Recolocacao com formulario (POST /contact/relocation)`

---

### Task 14 — `EtapasProjetoPage` + `ContratamosTalentosPage`

**Fontes:** `https://www.maistalent.com.br/etapas-do-projeto/` e `.../contratamos-talentos/`

**Conteúdo:**

- **`EtapasProjetoPage`:** sequência de etapas do projeto (usar/reaproveitar `site.phases` — Diagnóstico, Planejamento, Execução, Avaliação — conferindo com o texto real do alvo) com imagens já existentes em `src/assets/site/` (`consultoria-fases.jpg`, `fase-*.jpg`).
- **`ContratamosTalentosPage`:** processo de contratação de talentos para clientes (etapas + benefícios + CTA para `/contato`). Observação do recon: a página do alvo é enxuta (título + pouco texto) — **não inventar seções**; se o alvo for só texto, a página é só texto.

**Passos:**

1. Extrair o texto real das duas páginas (`webfetch`) e transcrever para `src/data/site.ts`.
2. Montar as páginas.
3. Testes: uma task, dois arquivos de teste — cada página renderiza o `<h1>` esperado e o CTA.

**Commit:** `feat(spa): paginas Etapas do Projeto e Contratamos Talentos`

---

### Task 15 — Conferir as páginas existentes contra o `audit.md`

**Objetivo:** fechar os achados S2/S3 das páginas que já existem.

**Passos:**

1. Percorrer `replica/audit.md` e aplicar o que for S2/S3 em `HomePage`, `SobrePage`, `ServicosPage`, `ServicoDetalhePage`, `ContatoPage`, `TopBar`, `Footer`.
2. Corrigir a inconsistência de marca (bug 7): alinhar "18 anos" × "15+ anos" — **usar o valor do alvo** (conferir no `recon.md`); se o alvo disser "18 anos", trocar `site.statistics`.
3. Atualizar `features.csv` (coluna `status`) e marcar os itens concluídos.
4. Se algum achado S1/S2 não puder ser resolvido, registrá-lo em `replica/bug-report.md` com severidade.

**Verificação:** `npx turbo run lint typecheck build --filter=rh-consulting` verde; `npm run test -w rh-consulting` verde.
**Commit:** `fix(spa): correcoes da auditoria de fidelidade (S2/S3)`

**🏁 Marco da Fase 3:** site completo (todas as rotas do alvo, exceto blog) e verificável.

---

## FASE 4 — Blog híbrido

### Task 16 — Sanitizador de HTML do WordPress  `[TDD]`

**Objetivo:** nenhum script/atributo perigoso do WP chega ao DOM.

**Arquivo:** `src/lib/sanitize.ts`

1. **RED:** `src/lib/sanitize.test.ts`
   ```ts
   import { describe, it, expect } from 'vitest';
   import { sanitizeHtml } from './sanitize';

   describe('sanitizeHtml', () => {
     it('remove script e iframe', () => {
       const out = sanitizeHtml('<p>ok</p><script>alert(1)</script><iframe src="x"></iframe>');
       expect(out).toContain('<p>ok</p>');
       expect(out).not.toContain('<script');
       expect(out).not.toContain('<iframe');
     });
     it('remove atributos on* e javascript:', () => {
       const out = sanitizeHtml('<a href="javascript:alert(1)" onclick="x()" style="color:red">t</a>');
       expect(out).not.toContain('onclick');
       expect(out).not.toContain('javascript:');
       expect(out).toContain('style="color:red"'); // estilos inline do WP são preservados
     });
     it('preserva a estrutura tipica de post', () => {
       const out = sanitizeHtml('<h2>T</h2><p><strong>b</strong> <em>i</em></p><ul><li>x</li></ul><img src="a.jpg" alt="a" />');
       expect(out).toContain('<h2>'); expect(out).toContain('<strong>'); expect(out).toContain('<li>');
     });
   });
   ```
2. **GREEN:** implementar sem dependências novas — allowlist de tags
   `h1..h6, p, br, hr, strong, b, em, i, u, s, a, ul, ol, li, blockquote, q, img, figure, figcaption, table, thead, tbody, tr, th, td, pre, code, span, div`
   e allowlist de atributos `href, src, alt, title, class, style, colspan, rowspan, target, rel`
   (remover `target` se não for `_blank|_rel` com `rel="noopener noreferrer"`). Remover todo `on*` e `javascript:`.
   Parsing com `DOMParser` (disponível no jsdom e no browser).

**Commit:** `feat(spa): sanitizador de HTML do WordPress`

---

### Task 17 — Script `sync:posts` (dados estáticos de fallback)

**Objetivo:** gerar o fallback versionado do blog.

**Arquivo:** `apps/rh_spa/scripts/sync-posts.mjs`

1. Adicionar script no `package.json`: `"sync:posts": "node scripts/sync-posts.mjs"`.
2. Comportamento:
   - `WP_API = process.env.VITE_WP_API_URL || 'https://www.maistalent.com.br'`
   - paginar `GET /wp-json/wp/v2/posts?per_page=100&page=N&_embed=1&status=publish` até esgotar (`X-WP-TotalPages`)
   - extrair por post: `slug, title, date, excerpt(html), content(html), categories(ids), coverUrl?`
   - `coverUrl` = `_embedded['wp:featuredmedia'][0].source_url` se existir
   - categorias: `GET /wp-json/wp/v2/categories?per_page=100&hide_empty=true` → `{ id, slug, name }`
   - **aplicar o mesmo sanitizador** (reimplementar a lógica em JS puro no script, ou — melhor — escrever `src/lib/sanitize.ts` de forma isomórfica: a função usa `DOMParser` e o script usa `linkedom`… **decisão:** manter o sanitizador **somente no runtime da SPA** e no script gravar o HTML cru. A sanitização acontece sempre antes do render. Isso evita dependência nova no script.)
   - gravar `src/data/posts/posts.json` e `src/data/posts/categories.json`
   - imprimir resumo: `N posts, M categorias`
3. Rodar uma vez e **versionar os JSONs**:
   ```bash
   npm run sync:posts -w rh-consulting
   ```
4. Adicionar `src/data/posts/posts.types.ts` com `PostSummary` e `PostFull`.

**Verificação:** JSON gerado tem ≥ 1 post; `npm run typecheck -w rh-consulting` verde.
**Commit:** `feat(spa): script sync:posts e fallback estatico do blog`

---

### Task 18 — Camada de serviço híbrida  `[TDD]`

**Objetivo:** runtime WP REST API com fallback estático e cache por sessão.

**Arquivo:** `src/services/posts.service.ts`

1. **RED:** `src/services/posts.service.test.ts`
   ```ts
   import { describe, it, expect, vi, beforeEach } from 'vitest';
   import { fetchPosts, fetchPostBySlug, __resetCache } from './posts.service';

   const mockFetch = vi.fn();

   beforeEach(() => { __resetCache(); vi.stubGlobal('fetch', mockFetch); });

   describe('posts.service', () => {
     it('usa a API do WP quando responde', async () => {
       mockFetch.mockResolvedValue({ ok: true, json: async () => [{ slug: 'a', title: { rendered: 'A' }, content: { rendered: '<p>x</p>' }, date: '2020-01-01', excerpt: { rendered: '' }, categories: [1] }] });
       const posts = await fetchPosts();
       expect(posts[0].slug).toBe('a');
     });

     it('cai para o fallback quando a API falha', async () => {
       mockFetch.mockRejectedValue(new Error('offline'));
       const posts = await fetchPosts();
       expect(posts.length).toBeGreaterThan(0);   // dados estáticos versionados
       expect(posts[0].slug).toBeTruthy();
     });

     it('cai para o fallback quando excede o timeout', async () => {
       mockFetch.mockImplementation(() => new Promise(() => {})); // nunca resolve
       const posts = await fetchPosts({ timeoutMs: 10 });
       expect(posts.length).toBeGreaterThan(0);
     });

     it('cacheia por sessao', async () => {
       mockFetch.mockResolvedValue({ ok: true, json: async () => [] });
       await fetchPosts(); await fetchPosts();
       expect(mockFetch).toHaveBeenCalledTimes(1);
     });

     it('fetchPostBySlug devolve null para slug inexistente', async () => {
       mockFetch.mockRejectedValue(new Error('x'));
       expect(await fetchPostBySlug('nao-existe')).toBeNull();
     });
   });
   ```
2. **GREEN:** implementar:
   - `const WP_API = import.meta.env.VITE_WP_API_URL || 'https://www.maistalent.com.br'`
   - `AbortSignal.timeout(timeoutMs ?? 5000)`
   - mapear o JSON do WP para `PostSummary`/`PostFull` (sanitizar `content.rendered` com `sanitizeHtml` da Task 16)
   - fallback: `import fallback from '@/data/posts/posts.json'`
   - cache em `Map` por chave (`'list'`, `` `post:${slug}` ``), com `__resetCache()` exportado para os testes
   - `fetchPostBySlug`: primeiro tenta filtrar o fallback local (rápido), senão `GET /wp-json/wp/v2/posts?slug=…&_embed=1`; se vazio → `null`
3. Criar `src/data/posts/__mock__/`? **Não** — os JSONs reais versionados servem de fixture.

**Commit:** `feat(spa): servico hibrido de posts (WP REST API + fallback estatico)`

---

### Task 19 — `ArtigosPage` + `ArtigoDetalhePage`  `[TDD]`

**Arquivos:** `src/pages/public/ArtigosPage.tsx`, `src/pages/public/ArtigoDetalhePage.tsx`

1. **RED:**
   - `ArtigosPage.test.tsx`: com `fetchPosts` mockado para retornar 2 posts, renderiza 2 `ArticleCard`; com falha de fetch, ainda renderiza cards (fallback); filtro por categoria (se `categories.json` tiver > 1 categoria visível no alvo) renderiza os botões de filtro.
   - `ArtigoDetalhePage.test.tsx`: slug inexistente → renderiza "não encontrado" (ou redireciona para `/artigos`); slug existente → `<h1>` = título, data formatada, conteúdo sanitizado (o `document` **não** contém `<script>`).
2. **GREEN:**
   - `ArtigosPage`: `SEO title="Artigos"`, `SectionTitle`, grid de `ArticleCard`, filtro por categoria via `useSearchParams`, estado de loading (skeleton) e empty state.
   - `ArtigoDetalhePage`: `Breadcrumbs` (Home / Artigos / título), data-box estilo alvo (dia grande + mês, borda direita `bg-site-accent`), `dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}`, `SEO title={post.title} description={excerpt} type="article" publishedAt={date}` + JSON-LD `Article`.
   - Link de volta para `/artigos`.
3. Conferir com o recon: o alvo usa `/category/artigos/` — mapear para `/artigos` (já está no plano de redirects da Task 23).

**Commit:** `feat(spa): blog (listagem, filtro por categoria e pagina de post)`

**🏁 Marco da Fase 4:** site completo + blog híbrido + 404.

---

## FASE 5 — Testes E2E (Playwright)

### Task 20 — Setup do Playwright

**Passos:**

1. Instalar:
   ```bash
   npm i -D @playwright/test -w rh-consulting
   npx playwright install chromium --with-deps   # ou só `chromium` se as deps já existirem
   ```
2. Criar `apps/rh_spa/playwright.config.ts`:
   ```ts
   import { defineConfig } from '@playwright/test';

   export default defineConfig({
     testDir: './e2e',
     timeout: 30_000,
     retries: process.env.CI ? 2 : 0,
     use: { baseURL: 'http://localhost:5173', trace: 'on-first-retry' },
     webServer: {
       command: 'npm run dev',
       url: 'http://localhost:5173',
       reuseExistingServer: !process.env.CI,
       timeout: 60_000,
     },
   });
   ```
3. Criar `e2e/` vazio + `.gitignore` local se necessário (`test-results/`, `playwright-report/` adicionar ao `.gitignore` da raiz).
4. Smoke: `e2e/smoke.spec.ts` visitando `/` e esperando um `<h1>`.
5. Rodar: `npm run test:e2e -w rh-consulting`.

**Verificação:** smoke verde.
**Commit:** `test(spa): setup do Playwright`

---

### Task 21 — Specs E2E

**Diretório:** `apps/rh_spa/e2e/`

> **Regra:** todos os specs são **herméticos** — interceptar a rede com `page.route(...)` para
> `**/contact**` e `**/wp-json/**`. Nenhum spec depende do `rh_api` nem do WordPress de produção.

| Spec | Cenários |
|---|---|
| `navigation.spec.ts` | visitar `/`, `/sobre`, `/servicos`, `/mentoria-de-carreira`, `/em-busca-de-recolocacao`, `/para-clientes/etapas-do-projeto`, `/para-clientes/contratamos-talentos`, `/artigos`, `/contato` → `response.status() === 200` e `<h1>` visível. `/rota-invalida` → texto de 404 |
| `menu.spec.ts` | desktop: hover em "Para Clientes" → submenu visível → clicar em "Etapas do Projeto" → URL correta. Mobile (`375x762`): hamburger → menu abre → fecha. Item ativo destacado |
| `contact-form.spec.ts` | `page.route('**/contact', ...)` → sucesso (mensagem de sucesso); resposta 400 → `role="alert"`; botão fica desabilitado durante o request |
| `relocation-form.spec.ts` | idem para `**/contact/relocation` |
| `blog.spec.ts` | rota `**/wp-json/wp/v2/posts**` → 200 com fixture → listagem renderiza 2 cards → clicar no primeiro → URL `/artigos/<slug>` → `<h1>` do post. Rota `abort()` → a listagem ainda renderiza (fallback estático) |
| `auth-regression.spec.ts` | rota `**/auth/login**` (ou o endpoint real de login) respondendo sucesso → preencher `/login` → cair em `/dashboard` |
| `seo.spec.ts` | em `/` e `/artigos`: `document.title` contém "Mais Talent"; `meta[name=description]` existe; `link[rel=canonical]` existe |

**Ordem de escrita:** `navigation` → `menu` → `contact-form` → `blog` → `auth-regression` → `seo`.

**Verificação:** `npm run test:e2e -w rh-consulting` verde (≈ 20 testes).
**Commit:** `test(spa): specs E2E de navegacao, formularios, blog e auth`

---

## FASE 6 — SEO e migração

### Task 22 — `SEO` em todas as páginas públicas + JSON-LD

**Passos:**

1. Adicionar `<SEO …>` em: `HomePage`, `SobrePage`, `ServicosPage`, `ServicoDetalhePage`, `MentoriaPage`, `RecolocacaoPage`, `EtapasProjetoPage`, `ContratamosTalentosPage`, `ArtigosPage`, `ArtigoDetalhePage`, `ContatoPage`, `NotFoundPage` (`robots: noindex` no 404).
   - Cada um: `title`, `description` (≤ 160 chars), `canonical` (path), `image` (hero existente).
   - `ServicoDetalhePage`: `title` dinâmico pelo serviço.
2. JSON-LD:
   - `HomePage`: `Organization` (nome, logo, telefone `+55 (17) 99719-7078`, `contato@maistalent.com.br`, `sameAs` [instagram, facebook, linkedin])
   - `ArtigoDetalhePage`: `Article` (já na Task 19)
   - `Breadcrumbs`: `BreadcrumbList` (já na Task 10)
3. Teste: `e2e/seo.spec.ts` cobre isso (ampliar para 2–3 rotas).

**Commit:** `feat(spa): SEO e JSON-LD em todas as paginas publicas`

---

### Task 23 — `sitemap.xml`, `robots.txt` e redirects

**Passos:**

1. `apps/rh_spa/public/robots.txt` (estático):
   ```
   User-agent: *
   Allow: /
   Disallow: /dashboard
   Disallow: /login

   Sitemap: https://www.maistalent.com.br/sitemap.xml
   ```
2. `apps/rh_spa/scripts/generate-sitemap.mjs`:
   - rotas fixas públicas (as 11 do plano)
   - lê `src/data/posts/posts.json` → `/artigos/<slug>` com `<lastmod>` = `date`
   - `SITE_URL = process.env.SITE_URL || 'https://www.maistalent.com.br'`
   - grava em `dist/sitemap.xml`
   - `package.json`: `"build": "tsc -b && vite build && node scripts/generate-sitemap.mjs"`
3. `replica/launch/redirects.htaccess` — mapeamento antigo → novo (para o Apache da Hostinger):
   ```apache
   RewriteEngine On
   RewriteCond %{REQUEST_URI} !^/dashboard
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
4. Gerar `replica/launch/post-redirects.htaccess` a partir de `posts.json` (script de 15 linhas dentro do `generate-sitemap.mjs`, opcional `--redirects`).
5. Escrever `replica/launch/checklist.md`: `SITE_URL`, título/description por rota, `X-Robots-Tag`, canonical única (sem `www` vs `www` duplo), testar `curl -I` dos redirects.

**Verificação:** `npm run build -w rh-consulting` gera `dist/sitemap.xml` com as 11 rotas + N posts; `dist/robots.txt` existe.
**Commit:** `feat(seo): sitemap, robots.txt e mapeamento de redirects`

---

## FASE 7 — Marca, verificação final e preflight

### Task 24 — Auditoria de marca (`replica-brand`)

**Passos:**

1. Rodar o sweep com regra invertida (procurar conteúdo de terceiros em `src/`):
   ```bash
   python3 /tmp/opencode/replica-skill/replica-brand/sweep.py apps/rh_spa/src
   ```
   > Ajustar o comando ao caminho real encontrado no clone da Task 1.
2. Procurar manualmente (o sweep é辅助): `SmMind`, `smmind`, `RH Consultoria`, `advocacia`, `Campinas`, `Guaxupé`, `Poços de Caldas` (os defaults errados da Task 6), logos/creditos de terceiros.
   ```bash
   grep -rniE "smmind|rh consultoria|advocac|guaxup[ée]|po[cç]os de caldas" apps/rh_spa/src
   ```
3. Escrever `replica/brand-checklist.md`:
   - nome "Mais Talent" consistente (nome do site, `SEO.name`, `site.name`, títulos)
   - logo/variantes (`logo-maistalent.png`) usado no header/footer/login
   - paleta `#7cd8d0` + neutros aplicada; nenhuma cor de terceiros
   - fonte `Hind` no site institucional
   - tom de voz nas páginas novas (transcrito do alvo, sem inventar)
   - **não há rebrand** — item marcado como N/A com justificativa
4. Corrigir qualquer achado.

**Verificação:** grep limpo; sweep sem achados.
**Commit:** `docs(replica): auditoria de marca + brand-checklist`

---

### Task 25 — Verificação final: parity, bug-report e preflight

**Passos:**

1. **Gate de código:**
   ```bash
   npx turbo run lint typecheck build --filter=rh-consulting
   npm run test -w rh-consulting
   npm run test:e2e -w rh-consulting
   ```
2. **Paridade:** atualizar `replica/features.csv` com o status final (`done`/`partial`/`pending`) e rodar:
   ```bash
   python3 /tmp/opencode/replica-skill/<caminho>/parity.py replica/features.csv | tee replica/parity-report.txt
   ```
   > Critério de aceite: **todos os `must` em `done`**. Qualquer `must` em `pending` → voltar para a task correspondente.
3. **`replica/bug-report.md`:** tabela `| ID | Severidade | Descrição | Status | Task |`. **Gate: nenhum S1/S2 aberto.**
4. **`replica/preflight.md`** (checklist com checkbox):
   ```md
   - [ ] lint/typecheck/build verdes
   - [ ] vitest verde
   - [ ] Playwright verde
   - [ ] parity: 100% dos must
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
5. **Migração:** documentar em `replica/launch/checklist.md` o passo a passo de publicação da Hostinger (upload do `dist/`, `.htaccess` com os redirects, processo Node para `rh_api`, variáveis de ambiente).
6. Atualizar o `Status` da spec para `Aprovado — implementado`.

**Verificação:** todos os gates verdes; preflight completo.
**Commit:** `docs(replica): parity final, bug-report e preflight de deploy`

---

## Resumo dos gates de verificação

Após **cada** task:

```bash
npx turbo run lint typecheck build --filter=rh-consulting
npm run test -w rh-consulting
```

Ao fim de cada **fase**: `npm run test:e2e -w rh-consulting` (a partir da Fase 5).

Antes do **deploy**: Seção 25 inteira (o preflight).

---

## Fora do escopo (não fazer)

- Rebrand / rename da marca
- Auditar ou alterar telas de auth e `/dashboard` (exceto o teste de regressão de login)
- Comentários, busca e shortcodes do WordPress
- Listing em App Store / Google Play
- Testes de unidade além dos listados
- Criar conteúdo novo para o blog
- Alterar `apps/rh_api` (só verificação de contrato)

---

## Riscos conhecidos

| Risco | Mitigação |
|---|---|
| `406 Not Acceptable` no curl da home do alvo | Usar `webfetch` ou UA de navegador; documentar em `recon-notes.md` |
| Playwright precisa de browser | `npx playwright install chromium`; se falhar nas deps de sistema, rodar `--with-deps` |
| Testes E2E sem backend | Interceptação total de rede (`page.route`) — nenhum spec depende de `rh_api`/WP |
| WP muda de tema | `recon.md` documenta o snapshot; o diff estrutural é a base |
| `dangerouslySetInnerHTML` | sanitizador com allowlist (Task 16) + teste |
| Escopo crescente | Cadeia fixada na spec; parar ao fim de uma fase deixa software funcionando |
