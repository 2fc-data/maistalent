import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';

/* Fiel ao .realfactory-not-found-* do tema original:
   fundo #23618e, "404" branco, título branco, caption #c3e7ff */
export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#23618e] px-4 py-24 text-center">
      <SEO title="Página não encontrada" robots="noindex" />
      <div>
        <h1 className="text-7xl font-bold leading-none text-white sm:text-8xl">404</h1>
        <h3 className="mt-6 text-2xl font-semibold text-white sm:text-3xl">
          Página não encontrada
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-base text-[#c3e7ff]">
          Nada correspondia aos seus critérios de pesquisa. Tente novamente com palavras-chave
          diferentes.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block border border-white px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#23618e]"
        >
          Ou volte à Homepage
        </Link>
      </div>
    </div>
  );
}
