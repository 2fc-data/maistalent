import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { Header } from './Header';

function renderHeader(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Header />
    </MemoryRouter>,
  );
}

function getHrefs() {
  return screen.getAllByRole('link').map((a) => a.getAttribute('href'));
}

describe('Header', () => {
  it('aponta para as rotas reais do menu do alvo', async () => {
    renderHeader();
    // subitens do dropdown só existem no DOM aberto
    await userEvent.click(screen.getByRole('button', { name: /para clientes/i }));
    const hrefs = getHrefs();
    for (const path of [
      '/',
      '/sobre',
      '/servicos',
      '/mentoria-de-carreira',
      '/em-busca-de-recolocacao',
      '/para-clientes/etapas-do-projeto',
      '/para-clientes/contratamos-talentos',
      '/artigos',
      '/contato',
    ]) {
      expect(hrefs).toContain(path);
    }
  });

  it('não aponta para rotas inexistentes (bug original)', async () => {
    renderHeader();
    await userEvent.click(screen.getByRole('button', { name: /para clientes/i }));
    const hrefs = getHrefs();
    expect(hrefs).not.toContain('/servicos/mentoria-de-carreira');
    expect(hrefs).not.toContain('/servicos/recolocacao-profissional');
    expect(hrefs).not.toContain('/servicos/para-empresas');
    expect(hrefs).not.toContain('/blog');
  });

  it('dropdown "Para Clientes" revela os dois subitens e alterna aria-expanded', async () => {
    renderHeader();

    const button = screen.getByRole('button', { name: /para clientes/i });
    expect(button).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByRole('link', { name: /etapas do projeto/i }),
    ).toHaveAttribute('href', '/para-clientes/etapas-do-projeto');
    expect(
      screen.getByRole('link', { name: /contratamos talentos/i }),
    ).toHaveAttribute('href', '/para-clientes/contratamos-talentos');

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('marca como ativo o item correspondente à rota atual (startsWith)', () => {
    renderHeader('/mentoria-de-carreira');
    // remove variações "hover:" para comparar só a classe aplicada de fato
    const base = (className: string) => className.replace(/hover:text-\[#81d8d0\]/g, '');

    const active = screen.getByRole('link', { name: /mentoria de carreira/i });
    expect(base(active.className)).toContain('text-[#81d8d0]');

    const servicos = screen.getByRole('link', { name: /^serviços$/i });
    expect(base(servicos.className)).not.toContain('text-[#81d8d0]');
  });
});
