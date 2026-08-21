import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import treinamento from '@/assets/site/treinamento-desenvolvimento.jpg';
import recrutamento from '@/assets/site/recrutamento-selecao.jpg';
import bgCoaching from '@/assets/site/bg-coaching.jpg';
import careerBg from '@/assets/site/career-bg.jpg';

const TEAL = '#81d8d0';

interface TextLayer {
  text: string;
  style: React.CSSProperties;
  responsiveStyle?: React.CSSProperties;
}

interface Slide {
  id: number;
  image: string;
  layers: TextLayer[];
  button?: {
    text: string;
    link: string;
    style: React.CSSProperties;
    responsiveStyle?: React.CSSProperties;
  };
}

const slides: Slide[] = [
  {
    id: 1,
    image: treinamento,
    layers: [
      {
        text: 'Bem-vindo a',
        style: {
          position: 'absolute',
          left: '65px',
          top: '200px',
          fontSize: '34px',
          lineHeight: '17px',
          fontWeight: 400,
          color: '#ffffff',
        },
        responsiveStyle: {
          left: '20px',
          top: '120px',
          fontSize: '22px',
        },
      },
      {
        text: 'MAIS TALENT',
        style: {
          position: 'absolute',
          left: '65px',
          top: '228px',
          fontSize: '89px',
          lineHeight: '89px',
          fontWeight: 700,
          color: TEAL,
        },
        responsiveStyle: {
          left: '20px',
          top: '148px',
          fontSize: '42px',
          lineHeight: '42px',
        },
      },
      {
        text: 'Treinando e Desenvolvendo Pessoas',
        style: {
          position: 'absolute',
          left: '65px',
          top: '333px',
          fontSize: '17px',
          lineHeight: '19px',
          fontWeight: 700,
          color: '#ffffff',
        },
        responsiveStyle: {
          left: '20px',
          top: '200px',
          fontSize: '14px',
        },
      },
      {
        text: 'A Mais Talent surgiu para atender a uma necessidade do mercado de trabalho. Nosso suporte é de extrema importância para quem está em busca de uma recolocação profissional, ou que pretende se desenvolver, crescer, evoluir como ser humano e na sua carreira.',
        style: {
          position: 'absolute',
          left: '65px',
          top: '375px',
          fontSize: '13px',
          lineHeight: '21px',
          fontWeight: 300,
          color: 'rgba(255,255,255,0.8)',
          maxWidth: '530px',
        },
        responsiveStyle: {
          left: '20px',
          top: '230px',
          fontSize: '12px',
          maxWidth: '85%',
        },
      },
    ],
  },
  {
    id: 2,
    image: recrutamento,
    layers: [
      {
        text: '97% DE ASSERTIVIDADE',
        style: {
          position: 'absolute',
          left: '50%',
          top: '205px',
          transform: 'translateX(-50%)',
          fontSize: '20px',
          fontWeight: 900,
          color: TEAL,
          whiteSpace: 'nowrap',
        },
        responsiveStyle: {
          top: '120px',
          fontSize: '16px',
        },
      },
      {
        text: 'Recrutamento de Pessoal',
        style: {
          position: 'absolute',
          left: '50%',
          top: '240px',
          transform: 'translateX(-50%)',
          fontSize: '41px',
          fontWeight: 700,
          color: '#ffffff',
          whiteSpace: 'nowrap',
        },
        responsiveStyle: {
          top: '148px',
          fontSize: '28px',
          whiteSpace: 'normal',
          textAlign: 'center',
        },
      },
      {
        text: 'SELEÇÃO E HUNTING',
        style: {
          position: 'absolute',
          left: '50%',
          top: '289px',
          transform: 'translateX(-50%)',
          fontSize: '27px',
          fontWeight: 700,
          color: '#ffffff',
          whiteSpace: 'nowrap',
        },
        responsiveStyle: {
          top: '190px',
          fontSize: '18px',
        },
      },
    ],
    button: {
      text: 'Saiba Mais',
      link: '/servicos/recrutamento-e-selecao',
      style: {
        position: 'absolute',
        left: '50%',
        top: '345px',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(0,0,0,0.75)',
        borderRadius: '30px',
        fontSize: '14px',
        color: '#ffffff',
        padding: '12px 35px',
        fontWeight: 600,
        textDecoration: 'none',
        display: 'inline-block',
      },
      responsiveStyle: {
        top: '240px',
        fontSize: '13px',
        padding: '10px 28px',
      },
    },
  },
  {
    id: 3,
    image: bgCoaching,
    layers: [
      {
        text: 'Curso',
        style: {
          position: 'absolute',
          left: '65px',
          top: '217px',
          fontSize: '12px',
          fontWeight: 700,
          color: TEAL,
        },
        responsiveStyle: {
          left: '20px',
          top: '130px',
          fontSize: '11px',
        },
      },
      {
        text: 'Preparatório',
        style: {
          position: 'absolute',
          left: '65px',
          top: '239px',
          fontSize: '50px',
          fontWeight: 700,
          color: '#ffffff',
        },
        responsiveStyle: {
          left: '20px',
          top: '148px',
          fontSize: '32px',
        },
      },
      {
        text: 'Como conseguir meu emprego',
        style: {
          position: 'absolute',
          left: '65px',
          top: '299px',
          fontSize: '10px',
          fontWeight: 700,
          color: '#ffffff',
        },
        responsiveStyle: {
          left: '20px',
          top: '190px',
          fontSize: '11px',
        },
      },
    ],
    button: {
      text: 'Saiba Mais',
      link: '/contato',
      style: {
        position: 'absolute',
        left: '65px',
        top: '334px',
        backgroundColor: 'rgba(0,0,0,0.75)',
        borderRadius: '30px',
        fontSize: '14px',
        color: '#ffffff',
        padding: '12px 35px',
        fontWeight: 600,
        textDecoration: 'none',
        display: 'inline-block',
      },
      responsiveStyle: {
        left: '20px',
        top: '225px',
        fontSize: '13px',
        padding: '10px 28px',
      },
    },
  },
  {
    id: 4,
    image: careerBg,
    layers: [],
  },
];

const CAROUSEL_HEIGHT = 540;

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];
  const carouselHeight = isMobile ? 380 : CAROUSEL_HEIGHT;

  return (
    <div
      className="relative mx-auto w-full max-w-[1130px] overflow-hidden"
      style={{ height: `${carouselHeight}px` }}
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

        {/* Dark overlay on carousel */}
        <div className="absolute inset-0 z-10 bg-black/25" />

        {/* Text layers */}
        <div
          className="absolute inset-0 z-20 font-['Antic_Didone',_sans-serif]"
          style={{ fontSmooth: 'always' }}
        >
          {slide.layers.map((layer, idx) => (
            <span
              key={idx}
              className="hidden md:inline"
              style={layer.style}
            >
              {layer.text}
            </span>
          ))}
          {slide.layers.map((layer, idx) => (
            <span
              key={`m-${idx}`}
              className="inline md:hidden"
              style={layer.responsiveStyle || layer.style}
            >
              {layer.text}
            </span>
          ))}

          {slide.button && (
            <>
              <Link
                to={slide.button.link}
                className="hidden md:inline-flex"
                style={slide.button.style}
              >
                {slide.button.text}
              </Link>
              <Link
                to={slide.button.link}
                className="inline-flex md:hidden"
                style={slide.button.responsiveStyle || slide.button.style}
              >
                {slide.button.text}
              </Link>
            </>
          )}
        </div>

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
