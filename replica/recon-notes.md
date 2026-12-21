# Recon notes — escopo, decisões e bloqueios

**Data:** 2026-12-21 · **Spec:** `docs/superpowers/specs/2026-12-21-maistalent-replica-audit-design.md`

## Escopo

- Clone funcional do site institucional https://www.maistalent.com.br/ em `apps/rh_spa` (React + TS + Vite + Tailwind v4 + shadcn/ui).
- Fidelidade **estrutural + funcional** (sem comparação pixel-perfect / `imgdiff.py`).
- Blog "Artigos" incluído, conteúdo **híbrido**: WP REST API em runtime + fallback estático versionado (`npm run sync:posts`).
- Testes: unit (vitest) + E2E (Playwright) + `replica-test`.
- Deploy: Hostinger (build estático da SPA + processo Node do `rh_api`). Site atual no smmind.com.br permanece até o preflight passar.

## Fora de escopo

- Rebrand (marca Mais Talent mantida; sem listing em App Store/Play Store).
- Auditoria/alteração das telas de auth e `/dashboard`.
- Comentários, busca e shortcodes do WordPress (sidebar "Pesquisar por:" ignorada).
- Conteúdo novo de blog; testes além dos definidos; alterações no `rh_api` (só verificação de contrato).

## Bloqueios e achados de rede

| Bloqueio | Detalhe | Mitigação |
|---|---|---|
| `406 Not Acceptable` | Home responde 406 para curl sem User-Agent | `webfetch` ou `curl -A "Mozilla/5.0 …"` |
| `500` em `/<slug>/` | Página individual de post quebrada no WP do alvo | Conteúdo via REST API (`/wp-json/wp/v2/posts`); **o clone corrige a leitura de posts** |
| Rest API OK | 5 posts, 1 categoria (`Artigos`), `_embed` com capa | Fonte do `sync:posts` |

## Decisões do usuário (confirmadas)

1. **Abordagem 3** — cadeia completa: recon → architect(revisão) → design → build → backend(verificação) → test → diff → brand → launch → deploy.
2. **Fidelidade estrutural + funcional** (opção A) — sem `imgdiff.py`.
3. **Blog em escopo** (opção B) com conteúdo **híbrido** (opção C).
4. **Playwright incluído** (opção C).
5. **Deploy Hostinger** com preflight antes de trocar o DNS.
6. Marca mantida; sem rebrand.

## Deltas do clone em relação ao alvo (deliberados)

| Delta | Justificativa |
|---|---|
| `RelocationForm` (`POST /contact/relocation`) na página de recolocação | Alvo não tem form (só telefone/WhatsApp); endpoint existe órfão no `rh_api` — previsto no plano (Task 9) |
| Página `Contratamos Talentos` com título + CTA mínimo | Alvo é uma página vazia (só `<h1>`); **não inventar conteúdo** |
| Busca do blog ausente | Fora de escopo (decisão do usuário) |
| Crédito "Site desenvolvido por SmMind Comunicação Ltda." no footer | É o crédito do antigo desenvolvedor do alvo; **não replicar** (seria marca de terceiro no clone) — ver `brand-checklist.md` |
| "Copyright 2017" do alvo | Desatualizado; no clone usar ano corrente no footer (S3, sem impacto funcional) |

## Inconsistências do próprio alvo (registradas, não "corrigidas" por conta própria)

- **18 anos** (topbar/footer/sobre) × **15 anos** (bio de contato) × **11 anos** (widget do blog) — usar **18 anos** como padrão (é o valor do topo, do footer e da página Sobre).
- **97% de assertividade** (home/serviços) × **98% média** (introdução de serviços) — transcrever como estão (cada página com seu número).
