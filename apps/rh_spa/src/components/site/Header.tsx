import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { site } from '@/data/site';

type NavItem = { label: string; path: string };
type NavGroup = { label: string; children: NavItem[] };

/* F20 — 8 itens top-level → 5, agrupando as três ofertas sob "Soluções"
   (Home sai da nav: o logotipo já é o link para "/"). */
const navItems: (NavItem | NavGroup)[] = [
  { label: 'Sobre Nós', path: '/sobre' },
  {
    label: 'Soluções',
    children: [
      { label: 'Serviços', path: '/servicos' },
      { label: 'Mentoria de Carreira', path: '/mentoria-de-carreira' },
      { label: 'Em busca de recolocação', path: '/em-busca-de-recolocacao' },
    ],
  },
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
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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

      {/* F21 — sticky no fluxo desde o topo (não some até atingir o hero) */}
      <nav
        ref={navRef}
        className="sticky top-0 z-[70] bg-black/80"
        aria-label="Navegação principal"
      >
        <div className="mx-auto flex max-w-[1130px] items-center gap-1 overflow-x-auto px-6 py-5 lg:px-12">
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
                    className={`relative px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                      groupActive
                        ? 'text-site-accent'
                        : 'text-white hover:text-site-accent'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-0.5 bg-site-accent transition-transform duration-200 ${
                        groupActive ? 'scale-x-100' : 'scale-x-0'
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
                          className={`block px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                            isPathActive(location.pathname, child.path)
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
                className={`group relative shrink-0 px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-site-accent'
                    : 'text-white hover:text-site-accent'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-0.5 bg-site-accent transition-transform duration-200 ${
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
