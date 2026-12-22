import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';
import { RelocationForm } from '@/components/site/RelocationForm';

export function RecolocacaoPage() {
  return (
    <div>
      <SEO title="Em busca de recolocação" canonical="/em-busca-de-recolocacao" />
      {/* Hero */}
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Em busca de recolocação</h1>
        </div>
      </section>

      {/* Conteúdo transcrevido do site original */}
      <section className="py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h3 className="text-xl font-bold text-primary">{site.recolocacao.title}</h3>
          {site.recolocacao.intro.map((text, i) => (
            <p key={i} className="mt-4 whitespace-pre-line text-gray-600">
              {text}
            </p>
          ))}

          <h3 className="mt-10 text-xl font-bold text-primary">{site.recolocacao.stepsTitle}</h3>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-gray-600">
            {site.recolocacao.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <h3 className="mt-10 text-xl font-bold text-primary">{site.recolocacao.successTitle}</h3>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-xl font-bold text-primary">
            {site.recolocacao.testimonialsTitle}
          </h3>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {site.recolocacao.testimonials.map((t) => (
              <figure key={t.author} className="rounded border border-gray-100 bg-white p-6 shadow-sm">
                <blockquote className="whitespace-pre-line text-sm text-gray-600">{t.quote}</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-primary">{t.author}</span>
                  <span className="block text-gray-500">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário (delta deliberado — não existe no alvo) */}
      <section className="py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <RelocationForm />
        </div>
      </section>
    </div>
  );
}
