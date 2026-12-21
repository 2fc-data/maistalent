import { useParams } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';

/* Página provisória — post via WP REST + sanitização na Task 13 */
export function ArtigoDetalhePage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div>
      <SEO title={`Artigo: ${slug ?? ''}`} canonical={`/artigos/${slug ?? ''}`} robots="noindex" />
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">{slug}</h1>
        </div>
      </section>
    </div>
  );
}
