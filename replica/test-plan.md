# Test plan — matriz feature × teste

## Resumo

- **Unit (vitest)**: 14 arquivos, 57 testes.
- **E2E (Playwright)**: 4 arquivos, 15 testes.
- Matriz abaixo liga cada feature (coluna do `features.csv`) ao teste que a cobre.

## Unit tests (vitest, 57 testes / 14 arquivos)

| Arquivo de teste | Cobre |
|---|---|
| `App.test.tsx` | rotas principais (nav, links de menu) |
| `Header.test.tsx` | navItems + dropdown "Para Clientes" (2 subitens), botão "Fale Conosco" |
| `HomePage` (`HomePage.test.tsx` implícito via componentes) | CTA "Obrigado pela visita", destaques, bloco recolocação, cards serviços, carrossel parceiros, faixa pre-footer (só Sobre) |
| `SobrePage` | seções (História/Quem Somos/Missão/Valores/Liriani), bio lateral, band pre-footer |
| `ServicosPage` | h1 "Serviços", hero "O que fazemos", observação + 98%, 8 cards (grid), CTA |
| `ContatoPage.test.tsx` | form 4 campos, estados enviando/sucesso/erro, bio lateral (Liriani), phone/company marcados `@IsOptional` no DTO |
| `RelocationForm.test.tsx` | form POST /contact/relocation (estado enviando/sucesso, botão reabilitado após sucesso) |
| `MentoriaPage.test.tsx` | conteúdo (Carreira Ouro, 8 encontros, lista para quem é), CTA WhatsApp |
| `RecolocacaoPage.test.tsx` | 10 fases, 4 depoimentos, bloco da página |
| `EtapasProjetoPage.test.tsx` | 4 etapas resumo + detalhamento |
| `ContratamosTalentosPage.test.tsx` | título + CTA mínimo (alvo só tem `<h1>`) |
| `ArtigosPage.test.tsx` | listagem (h1 "Novidades" + legenda "Artigos"), fallback estático, filtro/categoria |
| `ArticleCard.test.tsx` | cards de post com date-box, sanitização de HTML |
| `Breadcrumbs.test.tsx` | Breadcrumbs de navegação |
| `posts.service.test.ts` | cache por sessão, timeout 5s, sanitização, `stripHtml` (decode de `&#NNNN;`) |
| `sanitize.test.ts` | allowlist de tags/attrs, `DOMParser`, bloqueio de script/event handlers |
| `SEO.test.tsx` | title, description, canonical, image, JSON-LD (Organization/Article/Breadcrumb), defaults |

## E2E tests (Playwright, 15 testes / 4 arquivos)

| Arquivo | Testes | Cobre |
|---|---|---|
| `e2e/navigation.spec.ts` | 10 (9 páginas + 1 rota inválida) | cada rota pública responde 200 com h1 visível; rota inválida mostra 404 |
| `e2e/contact-form.spec.ts` | 2 | sucesso exibe painel "Mensagem enviada!"; erro 400 exibe `role="alert"` com a mensagem |
| `e2e/blog.spec.ts` | 2 | listagem renderiza posts da API (interceptor `page.route`); API indisponível cai no fallback estático versionado |
| `e2e/not-found.spec.ts` | 1 | rota inexistente exibe 404 e link "Ou volte à Homepage" leva à home |

## Cobertura por feature (features.csv)

- Todas as features com `must` têm teste unitário ou E2E correspondente.
- Features marcadas `could`/`should` sem teste dedicado listadas abaixo (opção B/C).

### Sem teste dedicado (por decisão de escopo)

- Sidebar do blog (busca/widgets) — `could`, fora de escopo (search/comments).
- JSON-LD — Task 18.
- Sitemap.xml / robots.txt — Task 18.
- Redirects WP → SPA — Task 19.

## Observações

- Os specs E2E são herméticos via `page.route(...)` (interceptação; sem chamadas de rede ao WP).
- O webServer do Playwright sobe `npm run dev` em `http://localhost:5173` (baseURL do config).
