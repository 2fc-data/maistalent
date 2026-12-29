import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';

/* Cores da faixa de destaques, amostradas do alvo (maistalent.com.br/etapas-do-projeto). */
const STRIP_BACKGROUNDS = ['#0a0a0a', '#242424', '#36b1a5', '#227169'] as const;

export function EtapasProjetoPage() {
  const { caption, highlights, steps, cta, ctaButton } = site.etapasProjeto;

  return (
    <div className="font-site">
      <SEO title="Etapas do Projeto" canonical="/para-clientes/etapas-do-projeto" />

      {/* Hero — página centralizada com imagem de fundo do alvo */}
      <section className="relative overflow-hidden py-20 lg:pt-[254px] lg:pb-[167px]">
        <img
          src={site.backgrounds.consultoriaFases}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto max-w-[1120px] px-4 text-center sm:px-6 lg:px-0">
          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-[75px] lg:leading-[1.2]">
            Etapas do Projeto
          </h1>
          <p className="mt-4 text-lg text-white lg:mt-[13px] lg:text-[25px] lg:leading-[1.7]">
            {caption}
          </p>
        </div>
      </section>

      {/* Destaques — faixa de 4 colunas coloridas com os selos de etapa */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((highlight, index) => (
            <div
              key={highlight.title}
              className="flex min-h-[320px] flex-col items-center justify-center px-6 py-14 text-center lg:min-h-[441px] lg:py-16"
              style={{ backgroundColor: STRIP_BACKGROUNDS[index] }}
            >
              <img
                src={highlight.image}
                alt={`${index + 1}ª etapa`}
                className="mb-10 h-[76px] w-auto object-contain"
              />
              <h4 className="max-w-[240px] text-xl font-extrabold leading-[1.2] text-white lg:text-[23px]">
                {highlight.title}
              </h4>
              <p className="mt-6 max-w-[240px] text-[13px] leading-[1.7] text-[#d8d8d8] lg:mt-[30px] lg:text-[15px]">
                {highlight.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Etapas detalhadas — faixas alternadas (#eeeeee / #ffffff) */}
      <section>
        {steps.map((step, index) => (
          <div key={step.title} className={index % 2 === 0 ? 'bg-[#eeeeee]' : 'bg-white'}>
            <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:min-h-[358px] lg:grid-cols-[333px_1fr] lg:gap-[50px] lg:px-0 lg:py-0">
              <div className="lg:pt-[109px] lg:pb-20">
                <h3 className="text-[24px] font-bold leading-[1.2] text-[#383838] lg:text-[28px]">
                  {step.title}
                </h3>
                <div
                  className="mt-8 h-[3px] w-24 bg-[#81d8d0] lg:mt-[35px]"
                  aria-hidden="true"
                />
              </div>
              <div className="lg:pt-[105px] lg:pb-[60px]">
                {step.paragraphs.map((text) => (
                  <p
                    key={text}
                    className="mb-5 text-base leading-[1.7] text-[#727272] last:mb-0 lg:text-[18px] lg:leading-[30.6px]"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-[#80d8d0]">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 lg:min-h-[181px] lg:flex-row lg:justify-between lg:px-0 lg:py-0 lg:text-left">
          <h3 className="text-xl font-light text-black sm:text-2xl lg:text-[26px] lg:leading-[1.2]">
            {cta}
          </h3>
          <a
            href="/contato"
            className="inline-flex shrink-0 items-center justify-center rounded-[3px] bg-[#1e1e1e] px-[33px] py-[15px] font-site text-[13px] font-bold leading-[1.7] text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {ctaButton}
          </a>
        </div>
      </section>
    </div>
  );
}
