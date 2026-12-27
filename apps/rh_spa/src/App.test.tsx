import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { describe, it, expect, vi } from 'vitest';

vi.mock('./services/posts.service', () => ({
  fetchPosts: vi.fn().mockResolvedValue([]),
  fetchPostBySlug: vi.fn().mockResolvedValue({
    slug: 'meu-post',
    title: 'Meu Post',
    date: '2018-08-02T00:00:00',
    excerpt: 'Resumo',
    coverUrl: '',
    categories: ['Artigos'],
    content: '<p>Conteúdo</p>',
  }),
}));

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
    ['/artigos', /novidades/i],
    ['/faq', /perguntas frequentes/i],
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

  it('/artigos/:slug renderiza o detalhe do artigo', async () => {
    renderRoute('/artigos/meu-post');
    expect(await screen.findByRole('heading', { level: 1, name: 'Meu Post' })).toBeInTheDocument();
  });
});
