import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';
import { HeroCarousel } from '@/components/site/HeroCarousel';
import imgRecrutamento from '@/assets/site/recrutamento-selecao.jpg';
import imgTreinamento from '@/assets/site/treinamento-desenvolvimento.jpg';
import imgDiagnostico from '@/assets/site/diagnostico-organizacional.jpg';
import imgImplantacao from '@/assets/site/implantacao-politicas-rh.jpg';
import imgAssessment from '@/assets/site/assessment.jpg';
import imgPremio from '@/assets/site/premio-destaque.jpg';
import imgRecolocacao from '@/assets/site/recolocacao-mercado-de-trabalho.jpg';
import imgEstatisticas from '@/assets/site/estatisticas-consultoria.jpg';
import callHome from '@/assets/site/call-home.jpg';

import logo1 from '@/assets/site/1.png';
import logo2 from '@/assets/site/2.png';
import logo3 from '@/assets/site/3.png';
import logo4 from '@/assets/site/4.png';
import logo5 from '@/assets/site/5.png';
import logo6 from '@/assets/site/6.png';
import logo7 from '@/assets/site/7.png';
import logo8 from '@/assets/site/8.png';
import logo9 from '@/assets/site/9.png';
import logo10 from '@/assets/site/10.png';
import logo11 from '@/assets/site/11.png';
import logo12 from '@/assets/site/12.png';
import logo13 from '@/assets/site/13.png';
import logo14 from '@/assets/site/14.png';
import logo15 from '@/assets/site/15.png';
import logo16 from '@/assets/site/16.png';
import logo17 from '@/assets/site/17.png';
import logo18 from '@/assets/site/18.png';
import logo19 from '@/assets/site/19.png';

const highlights = [
  {
    title: 'Recrutamento e Seleção / Hunting',
    description: 'Usamos as melhores ferramentas de recrutamento e seleção de pessoas.',
    image: imgRecrutamento,
  },
  {
    title: 'Treinamento e Desenvolvimento',
    description: 'Melhorias dos resultados através do desenvolvimento de seus colaboradores.',
    image: imgTreinamento,
  },
  {
    title: 'Diagnóstico Organizacional / Pesquisa de Clima',
    description: 'Promover melhorias nas relações.',
    image: imgDiagnostico,
  },
];

const programCards = [
  { title: 'Implantação de Políticas RH', image: imgImplantacao },
  { title: 'Assessment e Perfil Psicoprofissional', image: imgAssessment },
  { title: 'Programas: Prêmio Destaque/Ideia Premiada/Mudança de Cultura', image: imgPremio },
];

const focados = [
  'Contratar pessoas certa para posição certa;',
  'Melhorar a motivação, a capacidade técnica, o clima organizacional e os resultados da equipe/companhia.',
  'Trazer resultados através de pessoas;',
  'Desenvolver carreiras, permitindo a construção direta para o crescimento da empresa;',
  'Facilitar pessoas e empresas a criar, adaptar e aceitar mudanças como desafio não obstáculos;',
  'Potencializar o desempenho das pessoas, voltado para melhoria continua nos resultados.',
  'Relocação no mercado de trabalho & Mentoria de Carreira.',
];

const parceiros = [
  logo7, logo6, logo5, logo4, logo3, logo2, logo1,
  logo19, logo18, logo17, logo16, logo15, logo14, logo13, logo12, logo11, logo10, logo9, logo8,
];

export function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mais Talent',
    url: 'https://www.maistalent.com.br',
    logo: 'https://www.maistalent.com.br/logo-maistalent.png',
    description:
      'Consultoria de RH em São José do Rio Preto — recrutamento, seleção, treinamento e coaching.',
    sameAs: ['https://www.instagram.com/maistalentconsultoria'],
  };

  return (
    <div>
      <SEO
        title="Recrutamento, Seleção e Consultoria de RH"
        canonical="/"
        jsonLd={jsonLd}
      />
      {/* Home do alvo usa apenas h3s; h1 oculto preserva semântica e acessibilidade */}
      <h1 className="sr-only">Mais Talent — Recrutamento, Seleção e Consultoria de RH</h1>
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
                to="/servicos"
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

          {/* Curso Preparatório video */}
          <h3 className="mt-12 text-center text-xl font-bold text-gray-900 sm:text-2xl">
            Curso Preparatório: O que ninguém te conta do processo seletivo
          </h3>
          <div className="mx-4 mt-6">
            <div className="relative w-full overflow-hidden" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://www.youtube.com/embed/OK-npTHuaQY?wmode=transparent"
                title="Curso Preparatório: O que ninguém te conta do processo seletivo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recolocação block */}
      <section className="bg-white pb-16">
        <div className="mx-auto grid max-w-[1130px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900">Recolocação no Mercado de Trabalho</h3>
            <img
              src={imgRecolocacao}
              alt="Recolocação no Mercado de Trabalho"
              className="mt-6 h-auto w-full"
            />
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-gray-700">
              <p>
                Uma recolocação bem sucedida exige estratégia, foco e relacionamento com o mercado de
                trabalho. Nossa assessoria possibilita que o profissional reflita sobre sua carreira e
                conecte suas expectativas às oportunidades do mercado de trabalho.
              </p>
              <p>
                O processo é desenvolvido de maneira personalizada e sigilosa, preparando e apresentando
                o profissional às melhores oportunidades por meio do nosso networking com empresas de
                diversos segmentos, consultorias parceiras e headhunters.
              </p>
            </div>
            <Link
              to="/servicos"
              className="mt-6 inline-block border-2 border-[#81d8d0] bg-[#81d8d0] px-8 py-3.5 text-sm font-bold text-black transition-colors hover:bg-white"
            >
              Nossos Serviços
            </Link>
          </div>

          <div className="bg-[#f3f3f3] p-8">
            <h3 className="text-2xl font-semibold text-gray-900">
              Não se preocupe. Vamos ajudar você !
            </h3>
            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-[19px] font-medium text-gray-900">Metodologia</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-700">
                  Utilizamos uma metodologia estruturada para identificar as principais competências e
                  pontos de melhoria, valor de mercado, objetivos de carreira no curto, médio e longo
                  prazos resultando em um planejamento de carreira eficaz.
                </p>
              </div>
              <div>
                <h3 className="text-[19px] font-medium text-gray-900">Orientação Especializada</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-700">
                  O profissional é orientado para uma autoanálise, a fim de determinar suas escolhas de
                  carreira de maneira assertiva e ampla.
                </p>
              </div>
              <div>
                <h3 className="text-[19px] font-medium text-gray-900">Nossa equipe à sua disposição</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-700">
                  Contamos com uma equipe de consultores especialistas em gestão / aconselhamento de
                  carreira e coaching, utilizando uma tecnologia avançada para promover o encontro entre
                  oportunidades disponíveis no mercado e nossos assessorados.
                </p>
              </div>
            </div>
            <h3 className="mt-10 text-xl font-light leading-snug text-gray-900">
              Atuamos nas cidades de São José do Rio Preto, Ribeirão Preto, Campinas e Região.
            </h3>
            <Link
              to="/contato"
              className="mt-6 inline-block bg-[#2d3748] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1a202c]"
            >
              Contato
            </Link>
          </div>
        </div>
      </section>

      {/* Program cards */}
      <section className="bg-[#f3f3f3] py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {programCards.map((card) => (
              <Link key={card.title} to="/servicos" className="group text-center">
                <div className="mx-auto aspect-[800/420] max-w-[320px] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 text-base font-medium text-gray-900 group-hover:text-primary">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">Mais detalhes, uma ou duas linhas.</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/servicos"
              className="inline-block bg-[#2d3748] px-5 py-3.5 text-[11px] font-bold tracking-wide text-[#81d8d0] transition-colors hover:bg-[#1a202c]"
            >
              Todos os Nossos Serviços
            </Link>
          </div>
        </div>
      </section>

      {/* Somos focados em */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-semibold text-gray-900">Somos focados em:</h3>
          <div className="mt-6 space-y-3 text-lg text-gray-700">
            {focados.map((item) => (
              <p key={item}>– {item}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Resultados? */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">Resultados?</h3>
              <img
                src={imgEstatisticas}
                alt="Resultados"
                className="mt-6 h-auto w-full max-w-[609px]"
              />
            </div>
            <ul className="space-y-3 pt-10 text-[15px] text-gray-700">
              <li className="border-b border-[#d8d8d8] pb-3">Sucesso nas contratações</li>
              <li className="border-b border-[#d8d8d8] pb-3">Sua gestão otimizada</li>
              <li className="border-b border-[#d8d8d8] pb-3">97% de assertividade</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <div
        className="relative bg-cover bg-center py-14"
        style={{ backgroundImage: `url(${callHome})` }}
      >
        <div className="mx-auto flex max-w-[1130px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <h3 className="max-w-2xl text-xl font-light leading-snug text-gray-900 sm:text-2xl">
            Solicite um atendimento personalizado. Oferecemos consultoria sob medida para pequenas e
            médias empresas.
          </h3>
          <Link
            to="/contato"
            className="inline-block shrink-0 bg-[#2d3748] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1a202c]"
          >
            Contato
          </Link>
        </div>
      </div>

      {/* Nossos Parceiros */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-semibold text-gray-900">Nossos Parceiros</h3>
          <div className="mt-8 grid grid-cols-3 gap-6 sm:grid-cols-5 lg:grid-cols-7">
            {parceiros.map((logo, index) => (
              <div key={index} className="flex items-center justify-center">
                <img src={logo} alt={`Parceiro ${index + 1}`} className="h-auto max-w-full opacity-90" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
