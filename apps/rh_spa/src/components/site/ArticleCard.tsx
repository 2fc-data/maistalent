import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Folder } from 'lucide-react';
import type { PostSummary } from '@/data/posts.types';

interface ArticleCardProps {
  post: PostSummary;
}

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function parseDate(date: string): Date {
  return new Date(date.length === 10 ? `${date}T00:00:00` : date);
}

/** Card de post do listado — imagem grande + date-box dia/mês + metadados + "Leia Mais". */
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
    <article className="flex flex-col gap-6 border-b border-site-border pb-12 font-site">
      {post.coverUrl && (
        <Link
          to={`/artigos/${post.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block overflow-hidden"
        >
          <img
            src={post.coverUrl}
            alt=""
            className="h-64 w-full object-cover transition-transform duration-300 hover:scale-[1.02] sm:h-[380px] lg:h-[440px]"
            loading="lazy"
          />
        </Link>
      )}

      <div className="flex items-start gap-5">
        {/* date-box do alvo: dia grande + mês em caixa alta + borda accent */}
        <div className="w-14 shrink-0 border-r-2 border-site-accent pr-4 text-center">
          <div className="text-2xl font-bold leading-none text-site-heading">{day}</div>
          <div className="mt-1.5 text-xs uppercase tracking-wider text-site-body">{month}</div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-site-body">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-site-accent" aria-hidden="true" />
              <span>{longDate}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Folder className="h-3.5 w-3.5 text-site-accent" aria-hidden="true" />
              <span>{post.categories.join(', ')}</span>
            </span>
          </div>
          <h3 className="mt-2 text-2xl font-bold leading-snug text-site-heading sm:text-[28px]">
            <Link to={`/artigos/${post.slug}`} className="transition-colors hover:text-site-teal-ink">
              {post.title}
            </Link>
          </h3>
        </div>
      </div>

      <p className="site-body">{post.excerpt}</p>

      <Link
        to={`/artigos/${post.slug}`}
        className="inline-flex items-center gap-2 self-start text-[14px] font-semibold text-site-heading transition-colors hover:text-site-teal-ink"
      >
        <span>Leia Mais</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
