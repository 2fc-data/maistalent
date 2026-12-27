/**
 * @copyright 2025 RH
 * @license Apache-2.0
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO/SEO';

/**
 * Catch-all das rotas /dashboard/*: evita o 404 no layout público
 * para rotas autenticadas ainda não implementadas (ex.: /dashboard/users).
 */
export const UnderConstructionPage: React.FC = () => {
  const location = useLocation();

  return (
    <div className="mx-auto w-full max-w-[1130px] px-4 py-16">
      <SEO title="Em construção" robots="noindex, nofollow" />
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Wrench className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Esta seção está em construção
        </h1>
        <p className="mt-2 text-muted-foreground">
          A rota <code className="rounded bg-muted px-1.5 py-0.5 text-sm">{location.pathname}</code>{' '}
          ainda não foi implementada. Volte ao dashboard para acompanhar o progresso.
        </p>
        <Button asChild className="mt-6">
          <Link to="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar ao Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default UnderConstructionPage;
