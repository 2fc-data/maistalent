import { SEO } from '@/components/SEO/SEO';

/* Página provisória — lista de posts via WP REST na Task 13 */
export function ArtigosPage() {
  return (
    <div>
      <SEO title="Artigos" canonical="/artigos" />
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Artigos</h1>
        </div>
      </section>
    </div>
  );
}
