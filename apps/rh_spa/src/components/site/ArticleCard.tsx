import { Link } from 'react-router-dom';
import type { PostSummary } from '@/data/posts.types';

interface ArticleCardProps {
  post: PostSummary;
}

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function parseDate(date: string): Date {
  return new Date(date.length === 10 ? `${date}T00:00:00` : date);
}

/** Card de post do listado — date-box dia/mês + data longa + categoria + "Leia Mais". */
export function ArticleCard({ post }: ArticleCardProps) {
  const d = parseDate(post.date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = MONTHS[d.getMonth()];
  const longDate = d.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <article className="flex flex-col gap-4 border-b border-site-border pb-8">
      {post.coverUrl && (
        <Link to={`/artigos/${post.slug}`} tabIndex={-1} aria-hidden="true">
          <img
            src={post.coverUrl}
            alt=""
            className="h-56 w-full object-cover"
            loading="lazy"
          />
        </Link>
      )}

      <div className="flex items-start gap-4">
        {/* date-box do alvo: dia grande + mês */}
        <div className="w-14 shrink-0 border-r border-site-border pr-4 text-center">
          <div className="text-2xl font-bold leading-none text-primary">{day}</div>
          <div className="mt-1 text-sm uppercase text-gray-500">{month}</div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
            <span>{longDate}</span>
            <span>{post.categories.join(', ')}</span>
          </div>
          <h3 className="mt-1 text-xl font-bold text-gray-900">
            <Link to={`/artigos/${post.slug}`} className="hover:text-primary">
              {post.title}
            </Link>
          </h3>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-gray-600">{post.excerpt}</p>

      <Link
        to={`/artigos/${post.slug}`}
        className="self-start text-sm font-semibold text-primary hover:underline"
      >
        Leia Mais
      </Link>
    </article>
  );
}
