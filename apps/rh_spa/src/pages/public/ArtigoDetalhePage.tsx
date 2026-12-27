import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { sanitizeHtml } from '@/lib/sanitize';
import { fetchPostBySlug } from '@/services/posts.service';
import type { PostFull } from '@/data/posts.types';

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function parseDate(date: string): Date {
  return new Date(date.length === 10 ? `${date}T00:00:00` : date);
}

/** Post do blog: breadcrumbs, date-box do alvo, conteúdo sanitizado e JSON-LD Article. */
export function ArtigoDetalhePage() {
  const { slug } = useParams<{ slug: string }>();
  // resultado guardado junto do slug: o loading é derivado (sem setState síncrono no effect)
  const [result, setResult] = useState<{ slug: string; post: PostFull | null } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchPostBySlug(slug ?? '')
      .then((found) => {
        if (!cancelled) setResult({ slug: slug ?? '', post: found });
      })
      .catch(() => {
        if (!cancelled) setResult({ slug: slug ?? '', post: null });
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const loading = result === null || result.slug !== (slug ?? '');
  const post = loading ? null : result.post;

  if (loading) {
    return (
      <div role="status" aria-label="Carregando artigo" className="py-24">
        <div className="mx-auto h-64 max-w-[1380px] animate-pulse rounded bg-gray-100 px-4" />
      </div>
    );
  }

  if (!post) {
    return (
      <div>
        <SEO title="Artigo não encontrado" robots="noindex" />
        <section className="py-24">
          <div className="mx-auto max-w-[1380px] px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900">Artigo não encontrado</h1>
            <p className="mt-4 text-gray-600">
              O artigo que você procura não está disponível ou foi movido.
            </p>
            <Link
              to="/artigos"
              className="mt-8 inline-block rounded bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Voltar aos Artigos
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const d = parseDate(post.date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = MONTHS[d.getMonth()];
  const longDate = d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    datePublished: post.date,
    ...(post.coverUrl ? { image: post.coverUrl } : {}),
    publisher: { '@type': 'Organization', name: 'Mais Talent' },
    mainEntityOfPage: `https://www.maistalent.com.br/artigos/${post.slug}`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.maistalent.com.br/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Artigos',
          item: 'https://www.maistalent.com.br/artigos',
        },
        { '@type': 'ListItem', position: 3, name: post.title },
      ],
    },
  };

  return (
    <div>
      <SEO
        title={post.title}
        canonical={`/artigos/${post.slug}`}
        type="article"
        publishedAt={post.date}
        {...(post.coverUrl ? { image: post.coverUrl } : {})}
        jsonLd={jsonLd}
      />

      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs current={post.title} />
        </div>
      </section>

      <article className="py-12">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
          <header className="flex items-start gap-5 border-b border-site-border pb-6">
            {/* date-box estilo alvo: dia grande + mês, borda direita */}
            <div className="w-16 shrink-0 border-r-2 border-site-accent pr-4 text-center">
              <div className="text-3xl font-bold leading-none text-primary">{day}</div>
              <div className="mt-1 text-sm uppercase text-gray-500">{month}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">{longDate}</div>
              <h1 className="mt-1 text-3xl font-bold text-gray-900">{post.title}</h1>
              <div className="mt-2 text-xs text-gray-500">{post.categories.join(', ')}</div>
            </div>
          </header>

          {post.coverUrl && (
            <img
              src={post.coverUrl}
              alt=""
              className="mt-8 h-auto w-full object-cover"
              loading="lazy"
            />
          )}

          <div
            className="prose-blog mt-8 max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}
          />

          <div className="mt-12 border-t border-site-border pt-6">
            <Link to="/artigos" className="font-semibold text-primary hover:underline">
              Voltar aos Artigos
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
