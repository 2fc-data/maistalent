/**
 * @copyright 2025 RH
 * @license Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Construction, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO/SEO';

/**
 * Página inicial do painel autenticado (placeholder com shell real).
 */
export const DashboardPage: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-[1130px] px-4 py-12">
      <SEO title="Dashboard" robots="noindex, nofollow" />
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Painel de gestão da Mais Talent. As seções estão sendo implementadas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Construction className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Visão geral</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Indicadores e resumo de atividades — em construção.
            </p>
          </section>

          <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Usuários</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Gestão de acessos e perfis — em construção.
            </p>
            <Button asChild variant="link" className="mt-2 px-0 text-primary">
              <Link to="/dashboard/users">
                Ir para usuários
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
