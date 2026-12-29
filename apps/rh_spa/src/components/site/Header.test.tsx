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
    await userEvent.click(screen.getByRole('button', { name: /para clientes/i }));
    const hrefs = getHrefs();
    for (const path of [
      '/',
      '/sobre-nos',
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

  it('F22 — Esc fecha o dropdown e devolve o foco ao gatilho', async () => {
    renderHeader();
    const button = screen.getByRole('button', { name: /para clientes/i });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await userEvent.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
    expect(screen.queryByRole('link', { name: /etapas do projeto/i })).toBeNull();
  });

  it('F22 — clique fora do menu fecha o dropdown', async () => {
    renderHeader();
    const button = screen.getByRole('button', { name: /para clientes/i });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(screen.getByRole('link', { name: /^contato$/i }));
    expect(screen.queryByRole('link', { name: /etapas do projeto/i })).toBeNull();
  });

  it('fica oculta no topo inicial e preparada para aparecer fixa ao rolar até o hero', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: /navegação principal/i });
    expect(nav.className).toContain('fixed');
    expect(nav.className).toContain('top-0');
    expect(nav.className).toContain('-translate-y-full');
  });

  it('marca como ativo o item correspondente à rota atual com a linha inferior visível', () => {
    renderHeader('/mentoria-de-carreira');
    const active = screen.getByRole('link', { name: /mentoria de carreira/i });
    const underline = active.querySelector('span');
    expect(underline?.className).toContain('scale-x-100');

    const servicos = screen.getByRole('link', { name: /^serviços$/i });
    const servicosUnderline = servicos.querySelector('span');
    expect(servicosUnderline?.className).toContain('scale-x-0');
  });

  it('exibe os 8 itens de nível superior do domínio', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: /navegação principal/i });
    const groupButtons = Array.from(nav.querySelectorAll('button')).map(
      (b) => b.textContent,
    );
    expect(groupButtons).toEqual(['Para Clientes']);

    const navLinks = Array.from(nav.querySelectorAll('a')).map(
      (a) => a.textContent,
    );
    expect(navLinks).toEqual([
      'Home',
      'Sobre Nós',
      'Serviços',
      'Mentoria de Carreira',
      'Em busca de recolocação',
      'Artigos',
      'Contato',
    ]);
  });
});
