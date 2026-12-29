import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';
import { RelocationForm } from '@/components/site/RelocationForm';

export function RecolocacaoPage() {
  const testimonials = site.recolocacao.testimonials;
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <div className="font-site">
      <SEO title="Em busca de recolocação" canonical="/em-busca-de-recolocacao" />
      {/* Hero */}
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl">
            Em busca de recolocação
          </h1>
        </div>
      </section>

      {/* Conteúdo transcrevido do site original */}
      <section className="py-16">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-site-teal-ink">{site.recolocacao.title}</h2>
          {site.recolocacao.intro.map((text, i) => (
            <p key={i} className="mt-4 whitespace-pre-line site-body">
              {text}
            </p>
          ))}

          <h2 className="mt-10 text-xl font-bold text-site-teal-ink">
            {site.recolocacao.stepsTitle}
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 site-body">
            {site.recolocacao.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <h2 className="mt-10 text-xl font-bold text-site-teal-ink">
            {site.recolocacao.successTitle}
          </h2>
        </div>
      </section>

      {/* Depoimentos — slide horizontal */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Depoimento anterior"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-site-border bg-white text-site-heading transition-colors hover:border-site-accent hover:text-site-teal-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Próximo depoimento"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-site-border bg-white text-site-heading transition-colors hover:border-site-accent hover:text-site-teal-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <h2 className="text-right text-lg font-bold uppercase tracking-wider text-site-heading sm:text-xl">
              {site.recolocacao.testimonialsTitle}
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <figure key={t.author} className="w-full shrink-0 p-6 sm:p-10">
                  <blockquote className="whitespace-pre-line font-site-quote text-[15px] leading-relaxed text-site-body">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 text-right text-sm">
                    <span className="font-bold uppercase tracking-wide text-site-heading">
                      {t.author}
                    </span>
                    <span className="block italic text-site-body">{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {testimonials.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Ir para o depoimento ${idx + 1}`}
                aria-current={idx === current ? 'true' : undefined}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  idx === current ? 'bg-site-accent scale-110' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Formulário (delta deliberado — não existe no alvo) */}
      <section className="py-16">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <RelocationForm />
        </div>
      </section>
    </div>
  );
}
