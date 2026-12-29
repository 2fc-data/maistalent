import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { SEO } from '@/components/SEO/SEO';
import { ArticleCard } from '@/components/site/ArticleCard';
import { fetchPosts } from '@/services/posts.service';
import type { PostFull } from '@/data/posts.types';
import { site } from '@/data/site';
import fallbackPosts from '@/data/posts/posts.json';
import fallbackCategories from '@/data/posts/categories.json';

type Status = 'loading' | 'ready' | 'empty';

/** Listado do blog — banner "Novidades" + legenda "Artigos" + sidebar (alvo: /category/artigos/). */
export function ArtigosPage() {
  const [posts, setPosts] = useState<PostFull[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [category, setCategory] = useState<string>('');
  const [query, setQuery] = useState<string>('');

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

  const normalizedQuery = query.trim().toLowerCase();
  const visible = posts.filter((p) => {
    if (category && !p.categories.includes(category)) return false;
    if (
      normalizedQuery &&
      !p.title.toLowerCase().includes(normalizedQuery) &&
      !p.excerpt.toLowerCase().includes(normalizedQuery)
    ) {
      return false;
    }
    return true;
  });
  const categories = fallbackCategories.map((c) => c.name);

  return (
    <div className="font-site">
      <SEO title="Artigos" canonical="/artigos" />

      {/* Page title do alvo: banner com imagem + "Novidades" + legenda "Artigos" */}
      <section
        className="relative bg-cover bg-center py-24"
        style={{ backgroundImage: `url(${site.backgrounds.consultoriaContato})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Novidades</h1>
          <p className="mt-2 text-lg text-white/85">Artigos</p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
          {/* Coluna principal de artigos */}
          <div className="lg:border-r lg:border-site-border lg:pr-12">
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

                {visible.length === 0 ? (
                  <p className="py-10 text-center text-site-body">Nenhum artigo encontrado.</p>
                ) : (
                  <div className="space-y-12">
                    {visible.map((post) => (
                      <ArticleCard key={post.slug} post={post} />
                    ))}
                  </div>
                )}
              </>
            )}

            {status === 'empty' && (
              <p className="py-10 text-center text-site-body">Nenhum artigo encontrado.</p>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-10">
            <div className="relative">
              <label htmlFor="artigos-search" className="sr-only">
                Pesquisar artigos
              </label>
              <input
                id="artigos-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar ..."
                className="w-full border border-site-border bg-white py-3 pl-4 pr-10 text-sm text-site-heading outline-none transition-colors focus:border-site-accent"
              />
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-site-heading"
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-site-heading">
                Sobre Nós
              </h2>
              <p className="mt-4 site-body">
                18 anos de atuação no mercado de Recursos Humanos, somos especializados em
                Desenvolvimento Humano Empresarial, com profissionais com base sólida de
                competências técnicas-científicas, assegurando aos parceiros clientes a confiança
                de serem orientados por consultores experientes em seu exercício profissional.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-site-heading">
                Principais Serviços
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {site.services.slice(0, 8).map((servico) => (
                  <Link
                    key={servico.id}
                    to={`/servicos/${servico.slug}`}
                    title={servico.title}
                    className="group block aspect-square overflow-hidden bg-site-soft"
                  >
                    <img
                      src={servico.image}
                      alt={servico.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
