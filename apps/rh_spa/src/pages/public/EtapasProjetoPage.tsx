import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';

export function EtapasProjetoPage() {
  return (
    <div>
      <SEO title="Etapas do Projeto" canonical="/para-clientes/etapas-do-projeto" />
      {/* Hero — página centralizada com imagem de fundo do alvo */}
      <section className="relative overflow-hidden py-20 lg:pt-40 lg:pb-[120px]">
        <img
          src={site.backgrounds.consultoriaFases}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto max-w-[1380px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Etapas do Projeto</h1>
          <p className="mt-3 text-lg text-white/85">{site.etapasProjeto.caption}</p>
        </div>
      </section>

      {/* Destaques (h4 do alvo) */}
      <section className="py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {site.etapasProjeto.highlights.map((highlight) => (
              <div key={highlight.title}>
                <h4 className="text-base font-bold text-primary">{highlight.title}</h4>
                <div className="mt-2 mb-3 h-0.5 w-16 border-b-2 border-site-border" />
                <p className="text-sm text-gray-600">{highlight.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Etapas detalhadas (h3 do alvo) */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {site.etapasProjeto.steps.map((step) => (
            <div key={step.title} className="mb-10">
              <h3 className="text-xl font-bold text-primary">{step.title}</h3>
              {step.paragraphs.map((text) => (
                <p key={text} className="mt-4 text-gray-600">
                  {text}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="mx-auto flex max-w-[1380px] flex-col items-center gap-6 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:px-8 lg:text-left">
          <h3 className="text-xl font-bold text-gray-900">{site.etapasProjeto.cta}</h3>
          <a
            href="/contato"
            className="inline-block shrink-0 rounded bg-primary px-8 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            {site.etapasProjeto.ctaButton}
          </a>
        </div>
      </section>
    </div>
  );
}
