import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import treinamento from '@/assets/site/treinamento-desenvolvimento.jpg';
import recrutamento from '@/assets/site/recrutamento-selecao.jpg';
import bgCoaching from '@/assets/site/bg-coaching.jpg';
import careerBg from '@/assets/site/career-bg.jpg';

const TEAL = 'var(--color-site-accent)';
const WHITE = '#ffffff';
const WHITE_80 = 'rgba(255,255,255,0.8)';

/**
 * F12 — camadas em layout de fluxo (sem `top`/`left` absolutos) e tamanhos
 * em clamp(): o bloco de texto se centraliza verticalmente e escala entre
 * 380px e 540px de altura sem estourar ou sobrepor.
 */
interface TextLayer {
  text: string;
  size: string;
  weight?: number;
  color?: string;
  width?: string;
  lineHeight?: number | string;
}

interface Slide {
  id: number;
  image: string;
  align?: 'center';
  layers: TextLayer[];
  button?: {
    text: string;
    link: string;
  };
}

const slides: Slide[] = [
  {
    id: 1,
    image: treinamento,
    layers: [
      {
        text: 'MAIS TALENT',
        size: 'clamp(42px, 6.8vw, 89px)',
        weight: 700,
        color: TEAL,
        lineHeight: 1,
      },
      {
        text: 'Treinando e Desenvolvendo Pessoas',
        size: 'clamp(14px, 1.4vw, 17px)',
        weight: 700,
        color: WHITE,
      },
      {
        text: 'Somos referência na área de Gestão Humana Organizacional, oferecemos soluções diferenciadas de forma a contribuir e consolidar os resultados do negócio de nossos parceiro-cliente.',
        size: 'clamp(12px, 1.1vw, 13px)',
        weight: 300,
        color: WHITE_80,
        width: '530px',
        lineHeight: '21px',
      },
    ],
  },
  {
    id: 2,
    image: recrutamento,
    align: 'center',
    layers: [
      {
        text: 'Bem-vindo a',
        size: 'clamp(16px, 1.6vw, 20px)',
        weight: 400,
        color: WHITE,
      },
      {
        text: 'Recrutamento de Pessoal',
        size: 'clamp(28px, 3.2vw, 41px)',
        weight: 700,
        color: WHITE,
      },
      {
        text: 'SELEÇÃO E HUNTING',
        size: 'clamp(18px, 2.2vw, 27px)',
        weight: 700,
        color: WHITE,
      },
      {
        text: '97% DE ASSERTIVIDADE',
        size: 'clamp(16px, 1.6vw, 20px)',
        weight: 900,
        color: TEAL,
      },
    ],
    button: {
      // F39 — rótulo nomeia o destino, não "Saiba Mais" genérico
      text: 'Ver Recrutamento e Seleção',
      link: '/servicos/recrutamento-e-selecao',
    },
  },
  {
    id: 3,
    image: bgCoaching,
    layers: [
      {
        text: 'Curso',
        size: 'clamp(11px, 1vw, 12px)',
        weight: 700,
        color: TEAL,
      },
      {
        text: 'Preparatório',
        size: 'clamp(32px, 4vw, 50px)',
        weight: 700,
        color: WHITE,
      },
      {
        text: 'Como conseguir meu emprego',
        size: 'clamp(10px, 0.9vw, 11px)',
        weight: 700,
        color: WHITE,
      },
    ],
    button: {
      // F39 — destino /contato
      text: 'Fale Conosco',
      link: '/contato',
    },
  },
  {
    id: 4,
    image: careerBg,
    layers: [
      {
        text: 'Sua carreira',
        size: 'clamp(11px, 1vw, 12px)',
        weight: 700,
        color: TEAL,
      },
      {
        text: 'Recolocação & Mentoria de Carreira',
        size: 'clamp(28px, 3.4vw, 48px)',
        weight: 700,
        color: WHITE,
        width: '560px',
      },
      {
        text: 'Assessoria personalizada e sigilosa para conectar seu perfil às melhores oportunidades do mercado de trabalho.',
        size: 'clamp(12px, 1.1vw, 13px)',
        weight: 300,
        color: WHITE_80,
        width: '530px',
        lineHeight: '21px',
      },
    ],
    button: {
      // F11 — slide antes vazio ganha copy + CTA; F39 — rótulo por destino
      text: 'Conheça a Recolocação',
      link: '/em-busca-de-recolocacao',
    },
  },
];

const AUTOPLAY_MS = 7000;

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // F10 — autoplay pausável (hover/foco) e desligada com prefers-reduced-motion
  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(nextSlide, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [nextSlide, paused, reducedMotion]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div
      className="relative h-[380px] w-full overflow-hidden sm:h-[460px] md:h-[540px]"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques Mais Talent"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
        {/* Slide backgrounds */}
        {slides.map((s, i) => (
          <div
            key={s.id}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${s.image})`,
              opacity: i === currentSlide ? 1 : 0,
              zIndex: i === currentSlide ? 1 : 0,
            }}
          />
        ))}

        {/* Dark overlay on carousel (scrim para contraste do texto) */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(to right, rgba(0,0,0,0.55), rgba(0,0,0,0.30) 55%, rgba(0,0,0,0.25))',
          }}
        />

        {/* Text layers — layout de fluxo centralizado (F12) */}
        <div
          className={`absolute inset-0 z-20 flex items-center px-5 font-['Antic_Didone',_sans-serif] sm:px-8 md:px-[65px] ${
            slide.align === 'center' ? 'justify-center text-center' : 'justify-start'
          }`}
          style={{ fontSmooth: 'always' }}
        >
          <div className="flex w-full max-w-[560px] flex-col gap-4 md:gap-5">
            {slide.layers.map((layer, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: layer.size,
                  fontWeight: layer.weight ?? 400,
                  color: layer.color,
                  maxWidth: layer.width,
                  lineHeight: layer.lineHeight,
                }}
              >
                {layer.text}
              </span>
            ))}

            {slide.button && (
              <Link
                to={slide.button.link}
                className="mt-1 inline-flex w-fit items-center rounded-[30px] bg-black/75 px-[35px] py-3 text-[14px] font-semibold text-white no-underline transition-colors hover:bg-black md:text-[14px]"
              >
                {slide.button.text}
              </Link>
            )}
          </div>
        </div>

        {/* F10 — indicadores (dots) */}
        <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goToSlide(i)}
              aria-label={`Ir para o slide ${i + 1}`}
              aria-current={i === currentSlide ? 'true' : undefined}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                i === currentSlide ? 'bg-white' : 'bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* F10 — anúncio do slide ativo para leitores de tela */}
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          Slide {currentSlide + 1} de {slides.length}
        </span>

        {/* Prev / Next arrows */}
        <button
          onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-all hover:bg-black/50"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          onClick={() => goToSlide((currentSlide + 1) % slides.length)}
          className="absolute right-4 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-all hover:bg-black/50"
          aria-label="Próximo slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

      </div>
  );
}
