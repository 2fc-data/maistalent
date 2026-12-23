# Preflight de deploy

## Gates locais

- [x] lint/typecheck/build verdes (turbo) — `turbo run lint typecheck build --filter=rh-consulting` 3/3
- [x] vitest verde — 57/57 (14 arquivos)
- [x] Playwright verde — 15/15 (4 specs, herméticos via `page.route`)
- [x] parity: 100% dos must (parity-report.txt) — ver relatório abaixo
- [x] bug-report: sem S1/S2 abertos — todos os achados são deltas conhecidos ou tasks planejadas
- [x] sweep de marca limpo — `sweep.py --avoid "Mais Talent"` sem marcas de terceiros; `logo-smmind.png` removido
- [x] sitemap.xml gerado e acessível — `dist/sitemap.xml` (21 URLs) via `node scripts/generate-sitemap.mjs` no build
- [x] robots.txt gerado — `dist/robots.txt` (Disallow: /dashboard, /login)
- [x] redirects mapeados — `replica/launch/redirects.htaccess` + `post-redirects.htaccess` (5 posts)

## Gates de staging/deploy (Task 21)

- [ ] redirects testados em staging (`curl -I` de /sobre-nos, /etapas-do-projeto, /category/artigos)
- [ ] .env de produção definido (VITE_API_URL, VITE_WP_API_URL, DB_*, SMTP_*)
- [ ] build da SPA copiado para a Hostinger (`dist/` → public_html)
- [ ] `.htaccess` no diretório da SPA (redirects + fallback index.html)
- [ ] processo Node do rh_api no ar (PM2/Hostinger Node)
- [ ] DNS apontando para a Hostinger
- [ ] site antigo mantido até o preflight passar (sem downtime)
- [ ] validação pós-deploy: 3 rotas antigas (301), `/artigos` (200), form de contato (sucesso real), `sitemap.xml`

**Gate:** nenhum item pendente antes de publicar.
