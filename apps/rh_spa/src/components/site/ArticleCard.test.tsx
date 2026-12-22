import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { ArticleCard } from './ArticleCard';

const post = {
  slug: 'aplicando-o-circulo-de-zorro',
  title: 'Aplicando o Círculo de Zorro',
  date: '2018-08-02T00:00:00',
  excerpt: 'O ano era 1998...',
  coverUrl: 'https://exemplo/capa.jpg',
  categories: ['Artigos'],
  content: '',
};

describe('ArticleCard', () => {
  it('mostra date-box (dia/mês), data longa, categoria, título, excerpt e "Leia Mais"', () => {
    render(
      <MemoryRouter>
        <ArticleCard post={post} />
      </MemoryRouter>,
    );

    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByText('ago')).toBeInTheDocument();
    expect(screen.getByText(/2 de agosto de 2018/)).toBeInTheDocument();
    expect(screen.getByText('Artigos')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Aplicando o Círculo de Zorro' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/O ano era 1998/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /leia mais/i })).toHaveAttribute(
      'href',
      '/artigos/aplicando-o-circulo-de-zorro',
    );
  });

  it('renderiza a imagem de capa quando presente', () => {
    const { container } = render(
      <MemoryRouter>
        <ArticleCard post={post} />
      </MemoryRouter>,
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', 'https://exemplo/capa.jpg');
  });
});
