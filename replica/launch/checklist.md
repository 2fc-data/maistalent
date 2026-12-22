# Checklist de Launch (Task 20)

```md
- [ ] SITE_URL definido (VITE_API_URL, VITE_WP_API_URL, DB_*, SMTP_*) in `.env` produção
- [ ] build da SPA copiado para Hostinger (`npm run build -w rh-consulting`)
- [ ] .htaccess: `redirects.htaccess` + `post-redirects.htaccess` no diretório da SPA (fallback p/ index.html)
- [ ] `rh_api` processo Node (PM2 ou serviço Node da Hostinger) com `.env` de produção
- [ ] DNS apontando para a Hostinger após o preflight; manter site antigo (smmind.com.br) até validação
- [ ] Validação pós-deploy: `curl -I` de 3 rotas antigas (301), `/artigos` (200), form de contato (mensagem real), `sitemap.xml`
