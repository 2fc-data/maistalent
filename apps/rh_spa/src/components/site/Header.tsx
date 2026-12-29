import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { site } from '@/data/site';

type NavItem = { label: string; path: string };
type NavGroup = { label: string; children: NavItem[] };

const navItems: (NavItem | NavGroup)[] = [
  { label: 'Home', path: '/' },
  { label: 'Sobre Nós', path: '/sobre-nos' },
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

export function Header() {
  // F22 — apenas um grupo aberto por vez, identificado pelo rótulo
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [showNav, setShowNav] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Exibe a barra de navegação somente quando o header sai da tela (hero toca o topo)
  useEffect(() => {
    const updateNavVisibility = () => {
      const header = headerRef.current;
      if (!header) return;
      const rect = header.getBoundingClientRect();
      setShowNav(rect.height > 0 && rect.bottom <= 0);
    };
    updateNavVisibility();
    window.addEventListener('scroll', updateNavVisibility, { passive: true });
    window.addEventListener('resize', updateNavVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavVisibility);
      window.removeEventListener('resize', updateNavVisibility);
    };
  }, []);

  // F22 — fecha ao trocar de rota
  useEffect(() => {
    setOpenGroup(null);
  }, [location.pathname]);

  // F22 — Esc fecha e devolve o foco ao gatilho; clique fora fecha
  useEffect(() => {
    if (!openGroup) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroup(null);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [openGroup]);

  return (
    <>
      {/* Top header — scrolls with page */}
      <header ref={headerRef} className="relative z-50 border-b border-site-border bg-white font-site">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <Link to="/" className="shrink-0">
            <img src={site.logo} alt={site.name} className="h-14 w-auto lg:h-[82px]" />
          </Link>

          <div className="ml-auto hidden items-center xl:flex">
            {infoBlocks.map((block, index) => (
              <div
                key={block.title}
                className={`flex items-start gap-2.5 ${index < infoBlocks.length - 1
                  ? 'border-r border-site-border pr-7'
                  : ''
                  } ${index > 0 ? 'pl-7' : ''}`}
              >
                <CheckCircle2
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#111111]"
                  strokeWidth={1.75}
                />
                <div className="leading-snug">
                  <div className="whitespace-nowrap text-[15px] font-bold text-[#111111]">
                    {block.title}
                  </div>
                  <div className="whitespace-nowrap text-[13px] font-normal uppercase tracking-wide text-[#8c8c8c]">
                    {block.caption}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/contato"
            className="inline-flex shrink-0 items-center rounded-[4px] bg-site-accent px-8 py-4 text-[15px] font-bold text-[#111111] transition-all hover:brightness-95 active:scale-[0.98]"
          >
            Fale Conosco
          </Link>
        </div>
      </header>

      {/* Barra de navegação — aparece fixa no topo somente quando o hero toca o topo */}
      <nav
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-[70] bg-black/75 font-site transition-all duration-200 ${showNav
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
          }`}
        aria-label="Navegação principal"
      >
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 py-2 md:flex-nowrap md:gap-6 md:px-6 md:py-0 lg:gap-10 lg:px-8 xl:gap-12">
          {navItems.map((item) => {
            if (isGroup(item)) {
              const groupActive = item.children.some((child) =>
                isPathActive(location.pathname, child.path),
              );
              const isOpen = openGroup === item.label;
              const menuId = `nav-menu-${item.label.toLowerCase().replace(/\s+/g, '-')}`;
              return (
                <div key={item.label} className="relative shrink-0">
                  <button
                    type="button"
                    ref={isOpen ? triggerRef : undefined}
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    onClick={() => setOpenGroup(isOpen ? null : item.label)}
                    className={`group relative whitespace-nowrap py-[18px] text-[14px] font-bold uppercase leading-[22px] tracking-wider transition-colors ${groupActive
                      ? 'text-white'
                      : 'text-white hover:text-site-accent'
                      }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[3px] bg-site-accent transition-transform duration-200 ${groupActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={menuId}
                      className="absolute left-0 top-full z-10 min-w-56 bg-black/95 py-2 shadow-xl"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setOpenGroup(null)}
                          className={`block px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${isPathActive(location.pathname, child.path)
                            ? 'text-site-accent'
                            : 'text-white hover:text-site-accent'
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
                className={`group relative shrink-0 whitespace-nowrap py-[18px] text-[14px] font-bold uppercase leading-[22px] tracking-wider transition-colors ${isActive
                  ? 'text-white'
                  : 'text-white hover:text-site-accent'
                  }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[3px] bg-site-accent transition-transform duration-200 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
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
