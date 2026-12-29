import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import bannerMentoria from '@/assets/site/banner-mentoria-carreira.jpg';
import bannerRecolocacao from '@/assets/site/banner-recolocacao-profissional.jpg';
import bannerMaisTalent from '@/assets/site/banner-mais-talent.jpg';
import bannerRecrutamento from '@/assets/site/banner-recrutamento-pessoal.jpg';
import bannerCursoPreparatorio from '@/assets/site/banner-curso-preparatorio.jpg';

const TEAL = 'var(--color-site-accent)';
const WHITE = '#ffffff';
const WHITE_85 = 'rgba(255,255,255,0.85)';

interface TextLayer {
  text: string;
  size: string;
  weight?: number;
  color?: string;
  width?: string;
  lineHeight?: number | string;
  bullet?: boolean;
}

interface Slide {
  id: number;
  image: string;
  align?: 'center' | 'band';
  noScrim?: boolean;
  layers: TextLayer[];
  button?: {
    text: string;
    link: string;
  };
}

const MOTION_PRESETS = [
  { x: -28, y: 0, scale: 1 },
  { x: 28, y: 0, scale: 1 },
  { x: 0, y: 22, scale: 1 },
  { x: 0, y: -18, scale: 1 },
  { x: -16, y: 16, scale: 0.96 },
] as const;

const slides: Slide[] = [
  {
    id: 0,
    image: bannerMentoria,
    align: 'band',
    noScrim: true,
    layers: [
      {
        text: 'Mentoria de',
        size: 'clamp(22px, 2.3vw, 34px)',
        weight: 300,
        color: WHITE,
        lineHeight: 1.15,
      },
      {
        text: 'CARREIRA',
        size: 'clamp(34px, 3.8vw, 52px)',
        weight: 700,
        color: WHITE,
        lineHeight: 1.05,
      },
      {
        text: 'O segredo para o sucesso profissional',
        size: 'clamp(15px, 1.4vw, 20px)',
        weight: 400,
        color: WHITE_85,
        width: '280px',
        lineHeight: 1.45,
      },
    ],
    button: {
      text: 'CONHECER MAIS',
      link: '/mentoria-de-carreira',
    },
  },
  {
    id: 1,
    image: bannerRecolocacao,
    align: 'band',
    noScrim: true,
    layers: [
      {
        text: 'Recolocação',
        size: 'clamp(22px, 2.4vw, 34px)',
        weight: 300,
        color: WHITE,
        lineHeight: 1.15,
      },
      {
        text: 'PROFISSIONAL',
        size: 'clamp(34px, 4.2vw, 54px)',
        weight: 700,
        color: WHITE,
        lineHeight: 1.05,
      },
      {
        text: 'Seu currículo mais estratégico',
        size: 'clamp(14px, 1.2vw, 17px)',
        weight: 400,
        color: WHITE_85,
        lineHeight: 1.5,
        bullet: true,
      },
      {
        text: 'Melhor performance nas entrevistas',
        size: 'clamp(14px, 1.2vw, 17px)',
        weight: 400,
        color: WHITE_85,
        lineHeight: 1.5,
        bullet: true,
      },
      {
        text: 'Impulsione a sua carreira',
        size: 'clamp(14px, 1.2vw, 17px)',
        weight: 400,
        color: WHITE_85,
        lineHeight: 1.5,
        bullet: true,
      },
    ],
    button: {
      text: 'CONHECER MAIS',
      link: '/em-busca-de-recolocacao',
    },
  },
  {
    id: 2,
    image: bannerMaisTalent,
    noScrim: true,
    layers: [
      {
        text: 'Bem-vindo a',
        size: 'clamp(22px, 2.4vw, 34px)',
        weight: 300,
        color: WHITE,
        lineHeight: 1.15,
      },
      {
        text: 'MAIS TALENT',
        size: 'clamp(42px, 6vw, 82px)',
        weight: 700,
        color: TEAL,
        lineHeight: 1,
      },
      {
        text: 'Treinando e Desenvolvendo Pessoas',
        size: 'clamp(16px, 1.6vw, 22px)',
        weight: 700,
        color: WHITE,
        lineHeight: 1.3,
      },
      {
        text: 'Somos referência na área de Gestão Humana Organizacional, oferecemos soluções diferenciadas de forma a contribuir e consolidar os resultados do negócio de nossos parceiro-cliente.',
        size: 'clamp(14px, 1.15vw, 16px)',
        weight: 400,
        color: WHITE_85,
        width: '540px',
        lineHeight: 1.65,
      },
    ],
  },
  {
    id: 3,
    image: bannerRecrutamento,
    align: 'center',
    noScrim: true,
    layers: [
      {
        text: '97% DE ASSERTIVIDADE',
        size: 'clamp(15px, 1.4vw, 19px)',
        weight: 700,
        color: TEAL,
        lineHeight: 1.3,
      },
      {
        text: 'Recrutamento de Pessoal',
        size: 'clamp(30px, 3.6vw, 48px)',
        weight: 700,
        color: WHITE,
        lineHeight: 1.15,
      },
      {
        text: 'SELEÇÃO E HUNTING',
        size: 'clamp(18px, 2vw, 26px)',
        weight: 700,
        color: WHITE,
        lineHeight: 1.25,
      },
    ],
    button: {
      text: 'Saiba Mais',
      link: '/servicos/recrutamento-e-selecao',
    },
  },
  {
    id: 4,
    image: bannerCursoPreparatorio,
    align: 'center',
    noScrim: true,
    layers: [
      {
        text: 'Curso',
        size: 'clamp(14px, 1.2vw, 17px)',
        weight: 700,
        color: TEAL,
        lineHeight: 1.2,
      },
      {
        text: 'Preparatório',
        size: 'clamp(36px, 4.4vw, 56px)',
        weight: 700,
        color: WHITE,
        lineHeight: 1.1,
      },
      {
        text: 'Como conseguir meu emprego',
        size: 'clamp(15px, 1.3vw, 18px)',
        weight: 500,
        color: WHITE_85,
        lineHeight: 1.4,
      },
    ],
    button: {
      text: 'Saiba Mais',
      link: '/contato',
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
  const easeOut = [0.22, 1, 0.36, 1] as const;

  // Escolhe um efeito de entrada aleatório para os textos a cada troca de slide
  const textMotion = useMemo(() => {
    const idx = Math.floor(Math.random() * MOTION_PRESETS.length);
    return MOTION_PRESETS[idx];
  }, [currentSlide]);

  return (
    <div
      className="relative h-[400px] w-full overflow-hidden bg-neutral-900 sm:h-[480px] md:h-[540px]"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques Mais Talent"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Imagens de fundo sem texto e sem motion (apenas crossfade simples) */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url(${s.image})`,
            opacity: i === currentSlide ? 1 : 0,
            zIndex: i === currentSlide ? 1 : 0,
          }}
        />
      ))}

      {/* Dark overlay on carousel (scrim para contraste do texto) */}
      {!slide.noScrim && (
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              slide.align === 'center'
                ? 'rgba(0,0,0,0.58)'
                : 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.52) 55%, rgba(0,0,0,0.34) 100%)',
          }}
        />
      )}

      {/* Textos com efeitos motion aleatórios */}
      <div className="absolute inset-0 z-20 flex items-center font-site">
        <div
          className={`mx-auto flex w-full max-w-[1380px] px-16 sm:px-20 lg:px-24 ${
            slide.align === 'center'
              ? 'justify-center text-center'
              : slide.align === 'band'
                ? 'justify-start md:pl-[33%]'
                : 'justify-start'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex w-full max-w-[600px] flex-col gap-3 md:gap-4"
            >
              {slide.layers.map((layer, idx) => (
                <motion.span
                  key={`${slide.id}-${idx}`}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          x: textMotion.x,
                          y: textMotion.y,
                          scale: textMotion.scale,
                        }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : 0.08 + idx * 0.09,
                    ease: easeOut,
                  }}
                  className={`text-balance ${layer.bullet ? 'flex items-center gap-2.5' : ''}`}
                  style={{
                    fontSize: layer.size,
                    fontWeight: layer.weight ?? 400,
                    color: layer.color,
                    maxWidth: layer.width,
                    lineHeight: layer.lineHeight,
                  }}
                >
                  {layer.bullet && (
                    <span
                      className="inline-block h-2 w-2 shrink-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span>{layer.text}</span>
                </motion.span>
              ))}

              {slide.button && (
                <motion.div
                  key={`${slide.id}-btn`}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: reducedMotion ? 0 : 0.1 + slide.layers.length * 0.09,
                    ease: easeOut,
                  }}
                >
                  <Link
                    to={slide.button.link}
                    className={`mt-2 inline-flex w-fit items-center rounded-full border-2 border-white bg-black/55 px-8 py-3 font-site text-[13px] font-bold uppercase tracking-wider text-white no-underline transition-colors hover:bg-white hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-accent ${
                      slide.align === 'center' ? 'mx-auto' : ''
                    }`}
                  >
                    {slide.button.text}
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Barra de progresso do autoplay */}
      {!paused && !reducedMotion && (
        <motion.div
          key={`progress-${currentSlide}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
          className="absolute inset-x-0 bottom-0 z-30 h-[3px] origin-left bg-site-accent/80"
          aria-hidden="true"
        />
      )}

      {/* F10 — indicadores (dots) */}
      <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goToSlide(i)}
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === currentSlide ? 'true' : undefined}
            className={`h-2.5 w-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-accent ${
              i === currentSlide ? 'scale-110 bg-site-accent' : 'bg-white/45 hover:bg-white/75'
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
        type="button"
        onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white transition-all hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-accent"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        type="button"
        onClick={() => goToSlide((currentSlide + 1) % slides.length)}
        className="absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white transition-all hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-accent"
        aria-label="Próximo slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
