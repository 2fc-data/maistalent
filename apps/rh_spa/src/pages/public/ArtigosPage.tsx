import { useEffect, useState } from 'react';
import { SEO } from '@/components/SEO/SEO';
import { ArticleCard } from '@/components/site/ArticleCard';
import { fetchPosts } from '@/services/posts.service';
import type { PostFull } from '@/data/posts.types';
import fallbackPosts from '@/data/posts/posts.json';
import fallbackCategories from '@/data/posts/categories.json';

type Status = 'loading' | 'ready' | 'empty';

/** Listado do blog — título "Novidades" + legenda "Artigos" (alvo: /category/artigos/). */
export function ArtigosPage() {
  const [posts, setPosts] = useState<PostFull[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [category, setCategory] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    fetchPosts()
      .then((data) => {
        if (cancelled) return;
        setPosts(data);
        setStatus(data.length === 0 ? 'empty' : 'ready');
      })
      .catch(() => {
        // o serviço já engole falhas; rede extra para o caso de mock/rejeição inesperada
        if (cancelled) return;
        setPosts(fallbackPosts);
        setStatus(fallbackPosts.length === 0 ? 'empty' : 'ready');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = category ? posts.filter((p) => p.categories.includes(category)) : posts;
  const categories = fallbackCategories.map((c) => c.name);

  return (
    <div>
      <SEO title="Artigos" canonical="/artigos" />

      {/* Page title do alvo: "Novidades" + legenda "Artigos" */}
      <section className="bg-gray-50 py-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900">Novidades</h1>
          <p className="mt-2 text-lg text-gray-500">Artigos</p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {status === 'loading' && (
            <div role="status" aria-label="Carregando artigos" className="space-y-6">
              {[0, 1].map((i) => (
                <div key={i} className="h-40 animate-pulse rounded bg-gray-100" />
              ))}
            </div>
          )}

          {status === 'ready' && (
            <>
              {categories.length > 1 && (
                <label className="mb-8 block">
                  <span className="sr-only">Filtrar por categoria</span>
                  <select
                    aria-label="Filtrar por categoria"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded border border-site-border px-3 py-2 text-sm"
                  >
                    <option value="">Todas as categorias</option>
                    {categories.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <div className="space-y-10">
                {visible.map((post) => (
                  <ArticleCard key={post.slug} post={post} />
                ))}
              </div>
            </>
          )}

          {status === 'empty' && (
            <p className="py-10 text-center text-gray-500">Nenhum artigo encontrado.</p>
          )}
        </div>
      </section>
    </div>
  );
}
