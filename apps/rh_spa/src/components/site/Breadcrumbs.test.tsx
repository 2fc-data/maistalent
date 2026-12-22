import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { Breadcrumbs } from './Breadcrumbs';

describe('Breadcrumbs', () => {
  it('renderiza Home / Artigos / título com aria-label e links', () => {
    render(
      <MemoryRouter>
        <Breadcrumbs current="Aplicando o Círculo de Zorro" />
      </MemoryRouter>,
    );

    const nav = screen.getByLabelText(/breadcrumb/i);
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^home$/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /^artigos$/i })).toHaveAttribute('href', '/artigos');
    expect(screen.getByText('Aplicando o Círculo de Zorro')).toBeInTheDocument();
  });

  it('marca o item atual com aria-current="page"', () => {
    render(
      <MemoryRouter>
        <Breadcrumbs current="Página Atual" />
      </MemoryRouter>,
    );
    expect(screen.getByText('Página Atual')).toHaveAttribute('aria-current', 'page');
  });
});
