# Auditoria — alvo × clone (`apps/rh_spa`)

**Data:** 2026-12-21 · **Base:** `replica/recon.md` + código atual · **Gate:** nenhum S1 aberto ao fim da Fase C.

## S1 — bloqueante (quebra fluxo/rota do usuário)

| # | Achado | Evidência |
|---|---|---|
| 1 | Form de contato não envia `subject` → backend `rh_api` valida `ContactDto` (subject obrigatório) e responde **400**. SPA não trata erro | `src/pages/public/ContatoPage.tsx:19-30` (`fetch` sem `subject`); `apps/rh_api/src/contact/dto/contact.dto.ts` |
| 2 | **Header navItems apontam p/ rotas inexistentes** → 404: `/servicos/mentoria-de-carreira`, `/servicos/recolocacao-profissional`, `/servicos/para-empresas`, `/blog` | `src/components/site/Header.tsx:6-15` × `src/App.tsx:33-48` |
| 3 | Dropdown **"Para Clientes"** ausente no menu (alvo: Etapas do Projeto + Contratamos Talentos) | `src/components/site/Header.tsx` (lista plana, sem `children`) |
| 4 | **Blog inexistente**: sem rota `/artigos`, sem página, sem serviço WP REST, sem fallback estático | grep `wp-json\|posts` em `src/` → nada |
| 5 | Rotas novas ausentes: `/mentoria-de-carreira`, `/em-busca-de-recolocacao`, `/para-clientes/etapas-do-projeto`, `/para-clientes/contratamos-talentos`, `/artigos`, `/artigos/:slug` | `src/App.tsx:33-48` |
| 6 | **Sem página 404** (rota `*` não tratada → branco) | `src/App.tsx` (sem `path="*"`) |
| 7 | **`vite.config.ts` referencia `./src/test-setup.ts` inexistente** → `npm run test` quebra antes de rodar; sem script `test` no package.json | `apps/rh_spa/vite.config.ts` (`setupFiles`), `package.json` |
| 8 | **Playwright não instalado** (sem `@playwright/test`, sem config, sem specs) | `apps/rh_spa/package.json` |
| 9 | **SEO não aplicado às páginas públicas**: `SEO.tsx` só é usado em Login/Auth/ConfirmEmail; defaults errados ("RH Consultoria", descrição de advocacia em Campinas) | `src/components/SEO/SEO.tsx:5-8` |
| 10 | `POST /contact/relocation` **órfão** — nenhum form da SPA consome (alvo tb não tem; é delta do plano) | grep `relocation` em `src/` → nada |

## S2 — conteúdo divergente/ausente

| # | Achado | Evidência |
|---|---|---|
| 11 | **Home incompleta**: falta bloco "Recolocação no Mercado de Trabalho" (3 sub-blocos + cidades), lista "Somos focados em" (6 itens), bloco "Resultados?" (97%), faixa "Obrigado pela visita" existe mas conferir | `src/pages/public/HomePage.tsx` (162 linhas, seções listadas L41,100-162) |
| 12 | **Sobre incompleta** (64 linhas): falta "Nossa História"/"Mudança de Marca", "Quem Somos", bio **Liriani Guardiano**, faixa "Mais Talent Desenvolvendo…"; Missão/Valores simplificados | `src/pages/public/SobrePage.tsx:17-40` |
| 13 | **Rodapé divergente**: alvo = menu (Home, Sobre Nós, Serviços, **Coaching**, **Artigos**, Contato) + Atendimento (2 telefones + email) + texto "Empresa sediada em…"; SPA = colunas de serviços (`candidateLinks`/`companyLinks`) com links batendo a slugs inexistentes | `src/components/site/Footer.tsx:4-19,30+` |
| 14 | **Serviços**: alvo lista 8 (Headhunter, Mentoria, Recolocação, Curso Preparatório, Treinamento, **Teste Vocacional**, Diagnóstico, Gestão de Carreira); SPA usa `site.services` (9, inclui "Coaching executivo", não inclui Headhunter/Teste Vocacional como no alvo) | `src/data/site.ts:63-175` × `recon.md` |
| 15 | **Bio lateral ausente na página de contato** (alvo tem bio da Liriani ao lado do form) + placeholders do form divergentes (`Nome*`, `Email*`, `Assunto*`, `Mensagem*`) | `src/pages/public/ContatoPage.tsx` × `recon.md` |
| 16 | **Inconsistência de marca "anos"**: alvo 18 anos (topbar/footer/sobre) vs SPA `statistics` "15+ anos" — padronizar 18 | `src/data/site.ts:209-214` |
| 17 | **Slider home**: 3 slides presentes, mas conferir textos/camadas contra alvo (MAIS TALENT / Recrutamento 97% / Preparatório) — alvo tem "Saiba Mais" nos slides 2-3 | `src/components/site/HeroCarousel.tsx:29-260` |
| 18 | **Contato**: `fetch` cru com `VITE_API_URL` default `http://localhost:3000` em vez do axios `@/services/api` existente | `ContatoPage.tsx:19` vs `src/services/api.ts` |

## S3 — cosmético/detalhe

| # | Achado | Evidência |
|---|---|---|
| 19 | **Números do alvo**: 97% assertividade (home/serviços) vs "média de 98%" (intro serviços) vs SPA "98% Clientes satisfeitos" — transcrever como o alvo tem em cada página | `recon.md` × `site.ts:210` |
| 20 | Topbar social: alvo só Instagram (`maistalentconsultoria`); SPA expõe LinkedIn/Facebook com handles possivelmente errados | `TopBar.tsx:33` vs `site.ts:42-44` |
| 21 | Crédito "Site desenvolvido por SmMind Comunicação Ltda." no alvo — **não replicar** (terceiro) | `recon.md` |
| 22 | "Copyright 2017" do alvo → usar ano corrente (SPA já faz) | `Footer.tsx:22` |
| 23 | Página `contratamos-talentos` do alvo é **vazia** (só h1) — clone com título + CTA mínimo, sem inventar | `recon.md` |
| 24 | Post individual do alvo retorna **500** — conteúdo via REST API; clone corrige | `recon.md` |
| 25 | Sidebar do blog (busca + widgets) — busca fora de escopo; widgets opcionais | `recon-notes.md` |
| 26 | Instagram do alvo é `maistalentconsultoria`; SPA usa `maistalentbrasil` — conferir rede oficial | `site.ts:44` |
| 27 | **`site.phone` diverge do alvo**: SPA exibe `+55 (17) 3235-5566` (TopBar, via `wa.me`) · alvo mostra texto puro `+55 (17) 99719-7078` no topbar (sem link) e `+55 (11) 9 7318-8870` no rodapé; WhatsApp `5517999727295` também não confere | `site.ts:33-34` × `contato.html` topbar | polish Fase F (dados globais) |

## Conclusão

- **S1: 10 itens** — todos previstos em Fase C do plano (Tasks 5–15) + Task 14 (test-setup).
- **S2: 8 itens** — Tasks 5–10 + seções de página.
- **S3: 9 itens** — Task 18 (SEO) e polish de Fase F/G.
- **Já OK:** hero carousel com 3 slides, rotas `/`, `/sobre-nos`, `/servicos`, `/servicos/:slug`, `/contato`, `/login`, `/dashboard`, `/recolocacao` (interno), TopBar com telefone/horário, footer com 2 telefones.
