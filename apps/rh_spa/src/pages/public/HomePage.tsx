import { Link } from 'react-router-dom';
import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';
import { HeroCarousel } from '@/components/site/HeroCarousel';
import imgRecrutamento from '@/assets/site/recrutamento-selecao.jpg';
import imgTreinamento from '@/assets/site/treinamento-desenvolvimento.jpg';
import imgDiagnostico from '@/assets/site/diagnostico-organizacional.jpg';
import callHome from '@/assets/site/call-home.jpg';

const highlights = [
  {
    title: 'Recrutamento e Seleção / Hunting',
    description: 'Usamos as melhores ferramentas de recrutamento e seleção de pessoas.',
    image: imgRecrutamento,
    link: '/servicos/recrutamento-e-selecao',
  },
  {
    title: 'Treinamento e Desenvolvimento',
    description: 'Melhorias dos resultados através do desenvolvimento de seus colaboradores.',
    image: imgTreinamento,
    link: '/servicos/treinamento-e-desenvolvimento',
  },
  {
    title: 'Diagnóstico Organizacional / Pesquisa de Clima',
    description: 'Promover melhorias nas relações.',
    image: imgDiagnostico,
    link: '/servicos/diagnostico-organizacional',
  },
];

export function HomePage() {
  return (
    <div>
      <SEO title="Recrutamento, Seleção e Consultoria de RH" canonical="/" />
      <HeroCarousel />

      {/* Call Home image + CTA overlay */}
      <div className="relative">
        <img src={callHome} alt="Mais Talent" className="-mt-[60px] h-auto w-full" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex max-w-[1130px] items-center justify-between px-6 py-10 lg:px-12">
            <p className="text-lg font-medium text-gray-900">
              Obrigado pela visita. Em caso de dúvidas, estamos à disposição.
            </p>
            <Link
              to="/contato"
              className="inline-flex shrink-0 items-center bg-[#2d3748] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1a202c]"
            >
              Fale Conosco
            </Link>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <Link
                key={item.title}
                to={item.link}
                className="group overflow-hidden bg-white transition-all"
              >
                <div className="mx-4 mt-4 aspect-[16/7] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-5 pb-5 pt-6">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-primary sm:text-base">{item.title}</h3>
                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/servicos"
              className="inline-block bg-[#2d3748] px-5 py-3.5 text-[11px] font-bold tracking-wide text-[#81d8d0] transition-colors hover:bg-[#1a202c]"
            >
              Todos os Nossos Serviços
            </Link>
          </div>
          <div className="mx-4 mt-10">
            <div className="relative w-full overflow-hidden" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://www.youtube.com/embed/OK-npTHuaQY"
                title="Mais Talent"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Nossos Serviços</h2>
            <p className="mt-4 text-lg text-gray-500">Soluções completas para gestão de pessoas</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.slice(0, 6).map((service) => (
              <Link
                key={service.id}
                to={`/servicos/${service.slug}`}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 line-clamp-2">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/servicos"
              className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
            >
              Ver todos os serviços
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Pronto para transformar sua organização?
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Entre em contato e descubra como podemos ajudar.
          </p>
          <Link
            to="/contato"
            className="mt-8 inline-flex items-center rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
          >
            Solicitar Proposta
          </Link>
        </div>
      </section>
    </div>
  );
}
