import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { site } from '@/data/site';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Sobre Nós', path: '/sobre' },
  { label: 'Serviços', path: '/servicos' },
  { label: 'Mentoria de Carreira', path: '/servicos/mentoria-de-carreira' },
  { label: 'Em Busca de Recolocação', path: '/servicos/recolocacao-profissional' },
  { label: 'Para Clientes', path: '/servicos/para-empresas' },
  { label: 'Artigos', path: '/blog' },
  { label: 'Contato', path: '/contato' },
];

const infoBlocks = [
  { title: '18 anos de expertise', caption: 'em recursos humanos' },
  { title: 'RH estratégico', caption: 'foco em resultado' },
  { title: 'Treinamento', caption: 'e desenvolvimento' },
] as const;

const HERO_HEIGHT = 112;

export function Header() {
  const [showStickyNav, setShowStickyNav] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      if (isHome) {
        setShowStickyNav(window.scrollY >= HERO_HEIGHT);
      } else {
        setShowStickyNav(true);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  return (
    <>
      {/* Top header — scrolls with page */}
      <header className="relative z-50 border-b border-border bg-white">
        <div className="mx-auto flex max-w-[1130px] items-center justify-between px-6 py-4 lg:px-12">
          <Link to="/" className="shrink-0">
            <img src={site.logo} alt={site.name} className="h-12 w-auto lg:h-16" />
          </Link>

          <div className="hidden items-center gap-8 xl:flex">
            {infoBlocks.map((block) => (
              <div key={block.title} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-foreground" />
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-foreground">{block.title}</div>
                  <div className="text-xs text-muted-foreground">{block.caption}</div>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/contato"
            className="inline-flex shrink-0 items-center bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
          >
            Fale Conosco
          </Link>
        </div>
      </header>

      {/* Sticky nav — fixed at top after hero */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[70] bg-black/80 transition-transform duration-300 ${
          showStickyNav ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="mx-auto flex max-w-[1130px] items-center gap-1 overflow-x-auto px-6 py-5 lg:px-12">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative shrink-0 px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-[#81d8d0]'
                    : 'text-white hover:text-[#81d8d0]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-0.5 bg-[#81d8d0] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
