import { describe, it, expect, vi, beforeEach } from 'vitest';
import fallbackPosts from '@/data/posts/posts.json';

const wpPost = {
  id: 1,
  slug: 'meu-post',
  title: { rendered: 'Meu Post' },
  date: '2026-01-15T10:00:00',
  excerpt: { rendered: '<p>Resumo do post</p>' },
  content: { rendered: '<p>Conteudo</p><script>alert(1)</script>' },
  categories: [48],
  _embedded: { 'wp:featuredmedia': [{ source_url: 'https://exemplo/cover.jpg' }] },
};

const wpCategories = [{ id: 48, slug: 'artigos', name: 'Artigos' }];

const jsonResponse = (data: unknown) =>
  ({ ok: true, status: 200, json: async () => data }) as Response;

describe('posts.service', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
  });

  it('usa a resposta da API quando disponível e mapeia para PostFull', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse([wpPost]))
      .mockResolvedValueOnce(jsonResponse(wpCategories));
    vi.stubGlobal('fetch', fetchMock);

    const { fetchPosts } = await import('./posts.service');
    const posts = await fetchPosts();

    expect(fetchMock.mock.calls[0][0]).toContain('/wp-json/wp/v2/posts');
    expect(posts).toHaveLength(1);
    expect(posts[0]).toMatchObject({
      slug: 'meu-post',
      title: 'Meu Post',
      date: '2026-01-15T10:00:00',
      excerpt: 'Resumo do post',
      coverUrl: 'https://exemplo/cover.jpg',
      categories: ['Artigos'],
    });
    expect(posts[0].content).toContain('<p>Conteudo</p>');
    expect(posts[0].content).not.toContain('<script');
  });

  it('cai para o fallback estático quando a API rejeita', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    const { fetchPosts } = await import('./posts.service');
    const posts = await fetchPosts();

    expect(posts).toEqual(fallbackPosts);
    expect(posts.length).toBeGreaterThan(0);
  });

  it('cai para o fallback estático no timeout (AbortError)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new DOMException('The operation was aborted', 'AbortError')),
    );

    const { fetchPosts } = await import('./posts.service');
    const posts = await fetchPosts();

    expect(posts).toEqual(fallbackPosts);
  });

  it('cacheia por sessão — a segunda chamada não refaz o fetch', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse([wpPost]))
      .mockResolvedValueOnce(jsonResponse(wpCategories));
    vi.stubGlobal('fetch', fetchMock);

    const { fetchPosts } = await import('./posts.service');
    await fetchPosts();
    expect(fetchMock).toHaveBeenCalledTimes(2);

    await fetchPosts();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('fetchPostBySlug devolve o post existente e null para slug inexistente', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce(jsonResponse([wpPost]))
        .mockResolvedValueOnce(jsonResponse(wpCategories)),
    );

    const { fetchPostBySlug } = await import('./posts.service');
    expect((await fetchPostBySlug('meu-post'))?.title).toBe('Meu Post');
    expect(await fetchPostBySlug('inexistente')).toBeNull();
  });
});
