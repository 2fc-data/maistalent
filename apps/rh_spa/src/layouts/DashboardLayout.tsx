/**
 * @copyright 2025 RH
 * @license Apache-2.0
 */

import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { LogOut, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo_MaisTalent from '@/assets/logo_mt.png';

interface DashboardUser {
  name?: string;
  username?: string;
}

/**
 * Shell autenticado: cabeçalho próprio do painel + conteúdo via <Outlet />.
 * Todo rota /dashboard* fica protegida por ProtectedRoute no App.tsx.
 */
export const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();
  let user: DashboardUser | null = null;
  try {
    user = JSON.parse(sessionStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1130px] items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2" aria-label="Ir para o site">
              <img src={logo_MaisTalent} alt="Mais Talent" className="h-9 w-auto rounded-lg" />
              <span className="hidden text-sm font-semibold text-foreground sm:inline">
                {user?.name || user?.username || 'Painel'}
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
            >
              <Link to="/">
                <ExternalLink className="mr-2 h-4 w-4" />
                Ver site
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-border"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>
      <main id="main" className="flex-1 w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
