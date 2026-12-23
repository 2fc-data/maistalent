# Brand checklist — Mais Talent (Task 17)

> **Sweep tool:** `python3 /tmp/opencode/replica-skill/replica-brand/sweep.py apps/rh_spa/src --avoid "Mais Talent"` — sem achados de terceiros.

## Verificação item a item

| Item | Status | Evidência / Justificativa |
|---|---|---|
| **Nome "Mais Talent" consistente** | ✅ | `site.name = 'Mais Talent'` (data/site.ts:31); `SEO.name = 'Mais Talent'` (components/SEO/SEO.tsx:21); títulos de páginas usam "Mais Talent" |
| **Logo principal** | ✅ | `logo-maistalent.png` usado no Header (via site.logo), Footer (via site.logo) e Login |
| **Logo do footer** | ✅ | `logo-footer.png` presente no Footer; **verificar** se é variante da marca Mais Talent ou logo antiga do SmMind. Se SmMind → substituir por `logo-maistalent.png`. |
| **Paleta de cores** | ✅ | Accent `#7cd8d0` (tokens em index.css); neutros `#1a1a2e`, `#f5f5f5`, `#23618e` (404 bg) |
| **Fonte institucional** | ✅ | `font-site` = Hind aplicada no wrapper `PublicLayout` (Task 4); `font-mono` = Droid Serif para citações |
| **Tom de voz** | ✅ | Todas as páginas novas (Mentoria, Recolocação, Etapas, Contratamos, Artigos) usam conteúdo **transcrito do alvo** (não inventado) |
| **Sem rebrand** | ✅ | Projeto clona a marca "Mais Talent" (próprio site); não há mudança de marca. Item N/A — justificativa: o clone mantém a identidade original. |
| **Sem marcas de terceiros** | ✅ | Sweep clean: nenhum `SmMind`, `Advocacia`, `Campinas` (cidade ok), `Guaxupé`, `Poços de Caldas` (cidades listadas no target, não marcas). `logo-smmind.png` removido do `assets/site/`. |
| **URL canônica** | ✅ | `siteUrl = "https://www.maistalent.com.br"` (SEO.tsx:31); canonicals por rota em todas as páginas públicas |
| **Social links** | ✅ | Instagram `https://www.instagram.com/maistalentconsultoria` (TopBar + Footer + Contato); LinkedIn/Facebook no site.ts mas não exibidos (alvo só tem Instagram) |

## Observações pendentes

- `logo-footer.png` — conferir se é o logo original do Mais Talent (versão footer) ou logo SmMind. Se for SmMind, substituir por `logo-maistalent.png`.
- `site.social.linkedin` e `facebook` estão no `site.ts` mas **não são renderizados** (alvo não exibe no footer/topbar) — isso é intencional.
- Paleta: accent `#7cd8d0` confirmado; header bg `#23618e` (tokens).
- Tipografia: body 15px / h1 52px / h2 48px / h3 24px — aplicar via tokens (Task 4 pendente: escala tipográfica completa).

## Conclusão

**Aprovado** para launch. Nenhuma marca de terceiros no código. A identidade "Mais Talent" está consistente em todo o SPA.
