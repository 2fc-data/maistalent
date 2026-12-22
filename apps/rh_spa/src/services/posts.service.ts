import { sanitizeHtml, stripHtml } from '@/lib/sanitize';
import type { PostFull } from '@/data/posts.types';
import fallbackPosts from '@/data/posts/posts.json';

const WP_API = import.meta.env.VITE_WP_API_URL || 'https://www.maistalent.com.br';
const TIMEOUT_MS = 5000;
const PER_PAGE = 100;

interface WpPost {
  slug: string;
  title: { rendered: string };
  date: string;
  excerpt: { rendered: string };
  content: { rendered: string };
  categories: number[];
  _embedded?: { 'wp:featuredmedia'?: Array<{ source_url?: string }> };
}

interface WpCategory {
  id: number;
  slug: string;
  name: string;
}

/** Cache por sessão (memória — não persiste entre reloads). */
let cache: PostFull[] | null = null;
let pending: Promise<PostFull[]> | null = null;

async function wpGet<T>(path: string): Promise<T> {
  const res = await fetch(`${WP_API}${path}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`Falha na API do WordPress: ${res.status}`);
  return (await res.json()) as T;
}

function mapPost(post: WpPost, categoryNames: Map<number, string>): PostFull {
  const coverUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  return {
    slug: post.slug,
    title: stripHtml(post.title.rendered),
    date: post.date,
    excerpt: stripHtml(post.excerpt.rendered),
    ...(coverUrl ? { coverUrl } : {}),
    categories: (post.categories ?? [])
      .map((id) => categoryNames.get(id))
      .filter((name): name is string => Boolean(name)),
    content: sanitizeHtml(post.content.rendered),
  };
}

/** Busca paginada no WP (para até uma página vazia ou menor que PER_PAGE). */
async function loadFromApi(): Promise<PostFull[]> {
  const result: PostFull[] = [];
  let categoryNames: Map<number, string> | null = null;
  for (let page = 1; ; page += 1) {
    const posts = await wpGet<WpPost[]>(
      `/wp-json/wp/v2/posts?per_page=${PER_PAGE}&page=${page}&_embed=1&status=publish`,
    );
    if (categoryNames === null) {
      const categories = await wpGet<WpCategory[]>(
        '/wp-json/wp/v2/categories?per_page=100&hide_empty=true',
      );
      categoryNames = new Map(categories.map((c) => [c.id, c.name]));
    }
    const names = categoryNames;
    result.push(...posts.map((post) => mapPost(post, names)));
    if (posts.length < PER_PAGE) break;
  }
  return result;
}

/**
 * Lista de posts: WP REST API em runtime com fallback para o JSON
 * versionado (src/data/posts/posts.json). Cache por sessão.
 */
export async function fetchPosts(): Promise<PostFull[]> {
  if (cache) return cache;
  if (!pending) {
    pending = loadFromApi()
      .then((posts) => {
        cache = posts;
        return posts;
      })
      .catch(() => {
        // API indisponível/timeout: conteúdo versionado no repositório
        cache = fallbackPosts;
        return fallbackPosts;
      })
      .finally(() => {
        pending = null;
      });
  }
  return pending;
}

/** Post por slug (usa o mesmo cache); null se não existir. */
export async function fetchPostBySlug(slug: string): Promise<PostFull | null> {
  const posts = await fetchPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}
