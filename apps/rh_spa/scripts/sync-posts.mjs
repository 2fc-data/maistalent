#!/usr/bin/env node
/**
 * Sincroniza o conteúdo do blog (WP REST API) para o fallback versionado.
 * Uso: npm run sync:posts -w rh-consulting
 *
 * O HTML é gravado CRU aqui; a sanitização acontece sempre no runtime da SPA
 * (src/lib/sanitize.ts) antes do render — evita dependências novas no script.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const WP_API = process.env.VITE_WP_API_URL || 'https://www.maistalent.com.br';
const TIMEOUT_MS = 30000;
const PER_PAGE = 100;

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '../src/data/posts');

function stripHtml(html) {
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|pre|figcaption)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8217;|&rsquo;/g, '\u2019')
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#038;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

async function wpGet(pathname) {
  const res = await fetch(`${WP_API}${pathname}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'User-Agent': 'maistalent-replica-sync/1.0' },
  });
  if (!res.ok) throw new Error(`GET ${pathname} -> HTTP ${res.status}`);
  return res.json();
}

async function fetchAllPages(pathname) {
  const items = [];
  for (let page = 1; ; page += 1) {
    const batch = await wpGet(`${pathname}${pathname.includes('?') ? '&' : '?'}page=${page}`);
    items.push(...batch);
    if (batch.length < PER_PAGE) break;
  }
  return items;
}

async function main() {
  const categories = await fetchAllPages(
    `/wp-json/wp/v2/categories?per_page=${PER_PAGE}&hide_empty=true`,
  );
  const categoryName = new Map(categories.map((c) => [c.id, c.name]));

  const posts = await fetchAllPages(
    `/wp-json/wp/v2/posts?per_page=${PER_PAGE}&_embed=1&status=publish`,
  );

  const mapped = posts.map((post) => {
    const coverUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    return {
      slug: post.slug,
      title: stripHtml(post.title.rendered),
      date: post.date,
      excerpt: stripHtml(post.excerpt.rendered),
      ...(coverUrl ? { coverUrl } : {}),
      categories: (post.categories ?? [])
        .map((id) => categoryName.get(id))
        .filter(Boolean),
      content: post.content.rendered, // cru — sanitizado no runtime
    };
  });

  await writeFile(path.join(outDir, 'posts.json'), `${JSON.stringify(mapped, null, 2)}\n`);
  await writeFile(
    path.join(outDir, 'categories.json'),
    `${JSON.stringify(
      categories.map(({ id, slug, name }) => ({ id, slug, name })),
      null,
      2,
    )}\n`,
  );

  console.log(`${mapped.length} posts, ${categories.length} categorias`);
}

main().catch((err) => {
  console.error(`sync:posts falhou: ${err.message}`);
  process.exit(1);
});
