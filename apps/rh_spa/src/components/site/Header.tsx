import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { site } from '@/data/site';

type NavItem = { label: string; path: string };
type NavGroup = { label: string; children: NavItem[] };

/* Menu do site original: Home · Sobre Nós · Serviços · Mentoria · Recolocação ·
   Para Clientes ▾ (Etapas do Projeto | Contratamos Talentos) · Artigos · Contato */
const navItems: (NavItem | NavGroup)[] = [
  { label: 'Home', path: '/' },
  { label: 'Sobre Nós', path: '/sobre' },
  { label: 'Serviços', path: '/servicos' },
  { label: 'Mentoria de Carreira', path: '/mentoria-de-carreira' },
  { label: 'Em busca de recolocação', path: '/em-busca-de-recolocacao' },
  {
    label: 'Para Clientes',
    children: [
      { label: 'Etapas do Projeto', path: '/para-clientes/etapas-do-projeto' },
      { label: 'Contratamos Talentos', path: '/para-clientes/contratamos-talentos' },
    ],
  },
  { label: 'Artigos', path: '/artigos' },
  { label: 'Contato', path: '/contato' },
];

function isGroup(item: NavItem | NavGroup): item is NavGroup {
  return 'children' in item;
}

function isPathActive(pathname: string, path: string) {
  if (path === '/') return pathname === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
}

const infoBlocks = [
  { title: '18 anos de expertise', caption: 'em recursos humanos' },
  { title: 'RH estratégico', caption: 'foco em resultado' },
  { title: 'Treinamento', caption: 'e desenvolvimento' },
] as const;

const HERO_HEIGHT = 112;

export function Header() {
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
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
            if (isGroup(item)) {
              const groupActive = item.children.some((child) =>
                isPathActive(location.pathname, child.path),
              );
              return (
                <div key={item.label} className="relative shrink-0">
                  <button
                    type="button"
                    aria-expanded={openDropdown}
                    onClick={() => setOpenDropdown((open) => !open)}
                    className={`relative px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                      groupActive
                        ? 'text-[#81d8d0]'
                        : 'text-white hover:text-[#81d8d0]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-0.5 bg-[#81d8d0] transition-transform duration-200 ${
                        groupActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                  {openDropdown && (
                    <div className="absolute left-0 top-full z-10 min-w-56 bg-black/95 py-2 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setOpenDropdown(false)}
                          className={`block px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                            isPathActive(location.pathname, child.path)
                              ? 'text-[#81d8d0]'
                              : 'text-white hover:text-[#81d8d0]'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = isPathActive(location.pathname, item.path);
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
