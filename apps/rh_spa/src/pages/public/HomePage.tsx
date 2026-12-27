import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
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
import careerBg from '@/assets/site/career-bg.jpg';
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
  {
    title: 'Implantação de Políticas RH',
    description: 'Estruturação de políticas e rotinas de RH alinhadas à legislação e à cultura da empresa.',
    image: imgImplantacao,
  },
  {
    title: 'Assessment e Perfil Psicoprofissional',
    description: 'Análise do perfil comportamental e das competências para apoiar decisões de gestão de pessoas.',
    image: imgAssessment,
  },
  {
    title: 'Programas: Prêmio Destaque/Ideia Premiada/Mudança de Cultura',
    description: 'Iniciativas de reconhecimento e cultura que valorizam pessoas e resultados.',
    image: imgPremio,
  },
];

const focados = [
  'Contratar as pessoas certas para as posições certas;',
  'Melhorar a motivação, a capacidade técnica, o clima organizacional e os resultados da equipe/companhia.',
  'Trazer resultados através de pessoas;',
  'Desenvolver carreiras, permitindo a construção direta para o crescimento da empresa;',
  'Facilitar pessoas e empresas a criar, adaptar e aceitar mudanças como desafio não obstáculos;',
  'Potencializar o desempenho das pessoas, voltado para melhoria contínua nos resultados.',
  'Relocação no mercado de trabalho & Mentoria de Carreira.',
];

const parceiros = [
  logo7, logo6, logo5, logo4, logo3, logo2, logo1,
  logo19, logo18, logo17, logo16, logo15, logo14, logo13, logo12, logo11, logo10, logo9, logo8,
];

export function HomePage() {
  const [videoPlaying, setVideoPlaying] = useState(false);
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
      <HeroCarousel />

      {/* Call Home CTA band */}
      <div
        className="relative bg-cover bg-center py-12"
        style={{ backgroundImage: `url(${callHome})` }}
      >
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-8">
          <p className="site-band-title">
            Obrigado pela visita. Em caso de dúvidas, estamos à disposição.
          </p>
          <Link to="/contato" className="site-btn-dark">
            Fale Conosco
          </Link>
        </div>
      </div>

      {/* Highlights */}
      <section className="bg-site-surface py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <Link
                key={item.title}
                to="/servicos"
                className="group overflow-hidden transition-all"
              >
                <div className="mx-4 mt-4 aspect-[16/9] overflow-hidden rounded-[3px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-5 pb-5 pt-6 text-center font-site">
                  <h3 className="site-card-title group-hover:text-site-teal-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 site-body">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/servicos" className="site-btn-dark-accent">
              Todos os Nossos Serviços
            </Link>
          </div>

          {/* Curso Preparatório video */}
          <h2 className="mt-14 text-center font-site text-2xl font-normal text-site-heading sm:text-[32px]">
            Curso Preparatório: O que ninguém te conta do processo seletivo
          </h2>
          <div className="mx-4 mt-6">
            {/* F25 — facade: thumbnail + play carrega o iframe só no clique */}
            <div className="relative w-full overflow-hidden bg-black" style={{ paddingBottom: '56.25%' }}>
              {videoPlaying ? (
                <iframe
                  src="https://www.youtube.com/embed/OK-npTHuaQY?autoplay=1&wmode=transparent"
                  title="Curso Preparatório: O que ninguém te conta do processo seletivo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setVideoPlaying(true)}
                  aria-label="Reproduzir vídeo: Curso Preparatório — O que ninguém te conta do processo seletivo"
                  className="group absolute inset-0 h-full w-full"
                >
                  <img
                    src="https://i.ytimg.com/vi/OK-npTHuaQY/hqdefault.jpg"
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform group-hover:scale-110">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-8 w-8" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recolocação block */}
      <section className="bg-white pb-16 pt-6">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="mt-10 site-section-title">
              Recolocação no Mercado de Trabalho
            </h2>
            <img
              src={imgRecolocacao}
              alt="Recolocação no Mercado de Trabalho"
              className="mt-8 h-auto w-full"
            />
            <div className="mt-8 space-y-5 site-body">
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
            <Link to="/servicos" className="mt-8 site-btn-accent">
              Nossos Serviços
            </Link>
          </div>

          <div className="pt-10 lg:pl-6">
            <h3 className="site-section-title">
              Não se preocupe. Vamos ajudar você !
            </h3>
            <div className="mt-10 space-y-8">
              <div className="flex items-start gap-5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-site-accent text-site-accent">
                  <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="font-site text-[19px] font-normal text-site-heading">Metodologia</h3>
                  <p className="mt-2 text-pretty font-site text-[15px] leading-[1.75] text-site-body">
                    Utilizamos uma metodologia estruturada para identificar as principais competências e
                    pontos de melhoria, valor de mercado, objetivos de carreira no curto, médio e longo
                    prazos resultando em um planejamento de carreira eficaz.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-site-accent text-site-accent">
                  <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="font-site text-[19px] font-normal text-site-heading">
                    Orientação Especializada
                  </h3>
                  <p className="mt-2 text-pretty font-site text-[15px] leading-[1.75] text-site-body">
                    O profissional é orientado para uma autoanálise, a fim de determinar suas escolhas de
                    carreira de maneira assertiva e ampla.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-site-accent text-site-accent">
                  <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="font-site text-[19px] font-normal text-site-heading">
                    Nossa equipe à sua disposição
                  </h3>
                  <p className="mt-2 text-pretty font-site text-[15px] leading-[1.75] text-site-body">
                    Contamos com uma equipe de consultores especialistas em gestão / aconselhamento de
                    carreira e coaching, utilizando uma tecnologia avançada para promover o encontro entre
                    oportunidades disponíveis no mercado e nossos assessorados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cidades de atuação CTA band */}
      <div
        className="relative bg-cover bg-center py-12"
        style={{ backgroundImage: `url(${callHome})` }}
      >
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <h2 className="site-band-title">
            Atuamos nas cidades de São José do Rio Preto, Ribeirão Preto, Campinas e Região.
          </h2>
          <Link to="/contato" className="site-btn-dark">
            Contato
          </Link>
        </div>
      </div>

      {/* Program cards */}
      <section className="bg-site-surface py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {programCards.map((card) => (
              <Link key={card.title} to="/servicos" className="group text-center">
                <div className="mx-4 mt-4 aspect-[16/9] overflow-hidden rounded-[3px]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-5 pb-5 pt-6 font-site">
                  <h3 className="site-card-title group-hover:text-site-teal-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 site-body">
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/servicos" className="site-btn-dark-accent">
              Todos os Nossos Serviços
            </Link>
          </div>
        </div>
      </section>

      {/* Somos focados em + Resultados? (split 50/50) */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div
          className="relative bg-neutral-900 bg-cover bg-center px-8 py-16 lg:px-16 lg:py-20"
          style={{ backgroundImage: `url(${careerBg})` }}
        >
          <div className="mx-auto max-w-[580px] lg:ml-auto lg:mr-0">
            <h2 className="font-site text-[30px] font-normal text-site-accent sm:text-[34px]">
              Somos focados em:
            </h2>
            <div className="mt-8 space-y-5 font-site text-[16px] leading-[1.7] text-white">
              {focados.map((item) => (
                <p key={item}>– {item}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-site-surface px-8 py-16 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-[580px] lg:ml-0 lg:mr-auto">
            <h2 className="font-site text-[30px] font-normal text-site-heading sm:text-[34px]">
              Resultados?
            </h2>
            <img
              src={imgEstatisticas}
              alt="Resultados"
              className="mt-8 h-auto w-full"
            />
            <ul className="mt-8 divide-y divide-site-border border-b border-site-border font-site text-[15px] text-site-body">
              <li className="flex items-center gap-3 py-3.5">
                <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-[#111111]" strokeWidth={1.75} />
                <span>Sucesso nas contratações</span>
              </li>
              <li className="flex items-center gap-3 py-3.5">
                <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-[#111111]" strokeWidth={1.75} />
                <span>Sua gestão otimizada</span>
              </li>
              <li className="flex items-center gap-3 py-3.5">
                <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-[#111111]" strokeWidth={1.75} />
                <span>97% de assertividade</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <div
        className="relative bg-cover bg-center py-14"
        style={{ backgroundImage: `url(${callHome})` }}
      >
        <div className="relative mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <h2 className="max-w-4xl site-band-title">
            Solicite um atendimento personalizado. Oferecemos consultoria sob medida para pequenas e
            médias empresas.
          </h2>
          <Link to="/contato" className="site-btn-dark">
            Contato
          </Link>
        </div>
      </div>

      {/* Nossos Parceiros */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <h2 className="mt-6 text-center font-site text-[28px] font-bold text-site-heading">
            Nossos Parceiros
          </h2>
          <div className="mt-10 flex items-center gap-8 overflow-x-auto pb-6">
            {parceiros.map((logo, index) => (
              <div key={index} className="flex shrink-0 items-center justify-center">
                <img
                  src={logo}
                  alt=""
                  loading="lazy"
                  className="h-24 w-auto max-w-none object-contain opacity-90"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F40 — CTA persistente no mobile (páginas longas sem ação visível) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] md:hidden">
        <Link
          to="/contato"
          className="block w-full rounded-lg bg-[#1e1e1e] px-6 py-3.5 text-center font-site text-sm font-bold text-white transition-colors hover:bg-black"
        >
          Fale Conosco
        </Link>
      </div>
      <div className="h-[68px] md:hidden" aria-hidden="true" />
    </div>
  );
}
