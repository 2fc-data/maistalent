import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { PostFull } from '@/data/posts.types';

const { fetchPostsMock, fetchPostBySlugMock } = vi.hoisted(() => ({
  fetchPostsMock: vi.fn(),
  fetchPostBySlugMock: vi.fn(),
}));

vi.mock('@/services/posts.service', () => ({
  fetchPosts: fetchPostsMock,
  fetchPostBySlug: fetchPostBySlugMock,
}));

import { ArtigosPage } from './ArtigosPage';
import { ArtigoDetalhePage } from './ArtigoDetalhePage';

function makePost(overrides: Partial<PostFull> = {}): PostFull {
  return {
    slug: 'aplicando-o-circulo-de-zorro',
    title: 'Aplicando o Círculo de Zorro',
    date: '2018-08-02T00:00:00',
    excerpt: 'O ano era 1998, o filme "A máscara do Zorro"...',
    coverUrl: 'https://exemplo/capa.jpg',
    categories: ['Artigos'],
    content: '<p>Conteúdo do post.</p>',
    ...overrides,
  };
}

function renderList() {
  return render(
    <MemoryRouter>
      <ArtigosPage />
    </MemoryRouter>,
  );
}

function renderDetail(slug: string) {
  return render(
    <MemoryRouter initialEntries={[`/artigos/${slug}`]}>
      <ArtigoDetalhePage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  fetchPostsMock.mockReset();
  fetchPostBySlugMock.mockReset();
});

describe('ArtigosPage', () => {
  it('renderiza um card por post quando a API responde', async () => {
    fetchPostsMock.mockResolvedValue([
      makePost(),
      makePost({
        slug: 'linha-de-losada-ja-ouviu-falar',
        title: 'Linha de Losada, já ouviu falar?',
      }),
    ]);
    renderList();

    expect(await screen.findByText('Aplicando o Círculo de Zorro')).toBeInTheDocument();
    expect(screen.getByText('Linha de Losada, já ouviu falar?')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /leia mais/i })).toHaveLength(2);
  });

  it('ainda renderiza cards (fallback) quando o fetch falha', async () => {
    fetchPostsMock.mockRejectedValue(new Error('offline'));
    renderList();

    await waitFor(() => {
      expect(document.querySelector('article')).toBeTruthy();
    });
    expect(screen.getAllByRole('link', { name: /leia mais/i }).length).toBeGreaterThan(0);
  });

  it('mostra skeleton enquanto carrega e empty state se não houver posts', async () => {
    fetchPostsMock.mockReturnValue(new Promise(() => {}));
    const { unmount } = renderList();
    expect(screen.getByRole('status')).toBeInTheDocument();
    unmount();

    fetchPostsMock.mockResolvedValue([]);
    renderList();
    expect(await screen.findByText(/nenhum artigo/i)).toBeInTheDocument();
  });

  it('não mostra filtro de categoria com apenas uma categoria', async () => {
    fetchPostsMock.mockResolvedValue([makePost()]);
    renderList();
    await screen.findByText('Aplicando o Círculo de Zorro');
    expect(screen.queryByLabelText(/filtrar por categoria/i)).not.toBeInTheDocument();
  });

  it('usa o título de página do alvo ("Novidades" com legenda "Artigos")', async () => {
    fetchPostsMock.mockResolvedValue([makePost()]);
    renderList();
    expect(
      await screen.findByRole('heading', { level: 1, name: /novidades/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^artigos$/i, { selector: 'p' }),
    ).toBeInTheDocument();
  });
});

describe('ArtigoDetalhePage', () => {
  it('slug inexistente mostra mensagem de não encontrado com volta para /artigos', async () => {
    fetchPostBySlugMock.mockResolvedValue(null);
    renderDetail('nao-existe');

    expect(await screen.findByText(/não encontrado/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /artigos/i })).toHaveAttribute('href', '/artigos');
  });

  it('slug existente renderiza h1, data e conteúdo sanitizado (sem <script>)', async () => {
    fetchPostBySlugMock.mockResolvedValue(
      makePost({
        content: '<p>ok</p><script>alert(1)</script><h2>Seção</h2>',
      }),
    );
    renderDetail('aplicando-o-circulo-de-zorro');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Aplicando o Círculo de Zorro' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/2 de agosto de 2018/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Seção' })).toBeInTheDocument();
    // nenhum script de conteúdo (só o JSON-LD do SEO é permitido)
    expect(document.querySelector('script:not([type="application/ld+json"])')).toBeNull();
    expect(document.body.innerHTML).not.toContain('alert(1)');
  });

  it('possui breadcrumbs Home / Artigos / título e link de volta', async () => {
    fetchPostBySlugMock.mockResolvedValue(makePost());
    renderDetail('aplicando-o-circulo-de-zorro');

    const nav = await screen.findByLabelText(/breadcrumb/i);
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^home$/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /^artigos$/i })).toHaveAttribute('href', '/artigos');
    expect(screen.getByRole('link', { name: /voltar aos artigos/i })).toHaveAttribute(
      'href',
      '/artigos',
    );
  });
});
