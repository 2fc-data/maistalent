#!/usr/bin/env node
// Generate sitemap.xml for SPA static routes + dynamic posts
// Usage: node scripts/generate-sitemap.mjs

import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const SITE_URL = process.env.SITE_URL || 'https://www.maistalent.com.br';
const DIST_DIR = resolve('dist');

// Static public routes (11)
const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/sobre', changefreq: 'monthly', priority: 0.8 },
  { path: '/servicos', changefreq: 'monthly', priority: 0.9 },
  { path: '/servicos/recrutamento-e-selecao', changefreq: 'monthly', priority: 0.7 },
  { path: '/servicos/diagnostico-organizacional-pesquisa-de-clima', changefreq: 'monthly', priority: 0.7 },
  { path: '/servicos/gestao-de-carreira-e-sucessao', changefreq: 'monthly', priority: 0.7 },
  { path: '/servicos/implantacao-politicas-de-rh', changefreq: 'monthly', priority: 0.7 },
  { path: '/servicos/treinamento-e-desenvolvimento', changefreq: 'monthly', priority: 0.7 },
  { path: '/servicos/coaching-executivo-e-life', changefreq: 'monthly', priority: 0.7 },
  { path: '/servicos/teste-vocacional', changefreq: 'monthly', priority: 0.7 },
  { path: '/mentoria-de-carreira', changefreq: 'monthly', priority: 0.8 },
  { path: '/em-busca-de-recolocacao', changefreq: 'monthly', priority: 0.8 },
  { path: '/para-clientes/etapas-do-projeto', changefreq: 'monthly', priority: 0.7 },
  { path: '/para-clientes/contratamos-talentos', changefreq: 'monthly', priority: 0.7 },
  { path: '/artigos', changefreq: 'weekly', priority: 0.8 },
  { path: '/contato', changefreq: 'monthly', priority: 0.8 },
  { path: '/faq', changefreq: 'monthly', priority: 0.7 },
  { path: '/politica-de-privacidade', changefreq: 'yearly', priority: 0.3 },
];

function loadPosts() {
  const postsPath = resolve('src/data/posts/posts.json');
  try {
    const data = readFileSync(postsPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function generateSitemap() {
  const posts = loadPosts();
  const today = new Date().toISOString().split('T')[0];

  const postRoutes = posts.map((post) => ({
    path: `/artigos/${post.slug}`,
    lastmod: post.date ? post.date.split('T')[0] : today,
    changefreq: 'monthly',
    priority: 0.6,
  }));

  const allRoutes = [...STATIC_ROUTES, ...postRoutes];

  const urlset = allRoutes
    .map((r) => {
      const lastmod = r.lastmod || today;
      return `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlset}
</urlset>`;

  writeFileSync(resolve(DIST_DIR, 'sitemap.xml'), xml, 'utf-8');
  console.log(`✅ sitemap.xml generated at ${DIST_DIR}/sitemap.xml with ${allRoutes.length} URLs`);
}

generateSitemap();
