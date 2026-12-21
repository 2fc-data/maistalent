import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { describe, it, expect } from 'vitest';
import { AppRoutes } from './App';

function renderRoute(path: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe('AppRoutes', () => {
  const newRoutes: Array<[string, RegExp]> = [
    ['/mentoria-de-carreira', /mentoria de carreira/i],
    ['/em-busca-de-recolocacao', /recoloca|em busca/i],
    ['/para-clientes/etapas-do-projeto', /etapas/i],
    ['/para-clientes/contratamos-talentos', /contratamos/i],
    ['/artigos', /artigos/i],
  ];

  it.each(newRoutes)('rota %s renderiza a página correspondente', (path, heading) => {
    renderRoute(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('rota inválida renderiza a página 404 (404 + Página não encontrada)', () => {
    renderRoute('/rota-que-nao-existe');
    expect(screen.getByRole('heading', { level: 1, name: /^404$/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /página não encontrada/i })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /volte à homepage|voltar para a home/i }),
    ).toHaveAttribute('href', '/');
  });

  it('/artigos/:slug renderiza o detalhe do artigo', () => {
    renderRoute('/artigos/meu-post');
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});
