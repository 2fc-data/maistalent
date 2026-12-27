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
    // F22 — um dropdown por vez: coletar hrefs com cada grupo aberto
    await userEvent.click(screen.getByRole('button', { name: /soluções/i }));
    const solucoesHrefs = getHrefs();
    await userEvent.click(screen.getByRole('button', { name: /para clientes/i }));
    const clientesHrefs = getHrefs();
    const hrefs = [...solucoesHrefs, ...clientesHrefs];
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
    await userEvent.click(screen.getByRole('button', { name: /soluções/i }));
    const solucoesHrefs = getHrefs();
    await userEvent.click(screen.getByRole('button', { name: /para clientes/i }));
    const hrefs = [...solucoesHrefs, ...getHrefs()];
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
    const button = screen.getByRole('button', { name: /soluções/i });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await userEvent.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
    expect(screen.queryByRole('link', { name: /mentoria de carreira/i })).toBeNull();
  });

  it('F22 — clique fora do menu fecha o dropdown', async () => {
    renderHeader();
    const button = screen.getByRole('button', { name: /soluções/i });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(screen.getByRole('link', { name: /contato/i }));
    // navegação fecha o menu (efeito de rota); em todo caso não permanece aberto
    expect(screen.queryByRole('link', { name: /mentoria de carreira/i })).toBeNull();
  });

  it('F21 — a nav principal fica visível desde o topo (sticky no fluxo)', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: /navegação principal/i });
    expect(nav.className).toContain('sticky');
    expect(nav.className).not.toContain('-translate-y-full');
  });

  it('marca como ativo o item correspondente à rota atual (startsWith)', async () => {
    renderHeader('/mentoria-de-carreira');
    // remove variações "hover:" para comparar só a classe aplicada de fato
    const base = (className: string) => className.replace(/hover:text-site-accent/g, '');

    await userEvent.click(screen.getByRole('button', { name: /soluções/i }));
    const active = screen.getByRole('link', { name: /mentoria de carreira/i });
    expect(base(active.className)).toContain('text-site-accent');

    const servicos = screen.getByRole('link', { name: /^serviços$/i });
    expect(base(servicos.className)).not.toContain('text-site-accent');
  });

  it('mantém no máximo 5 itens de nível superior (F20)', () => {
    renderHeader();
    // Itens de nível superior: Sobre Nós, Soluções, Para Clientes, Artigos, Contato (≤5)
    const groupButtons = screen
      .getAllByRole('button')
      .map((b) => b.textContent);
    expect(groupButtons).toEqual(['Soluções', 'Para Clientes']);
    // links de nível superior da nav (exclui CTA / Fale Conosco)
    const topLevelLinks = screen
      .getAllByRole('link')
      .filter((a) => {
        const href = a.getAttribute('href');
        return href && !['/', '/contato'].includes(href) && !a.textContent.includes('Fale');
      })
      .map((a) => a.textContent);
    expect(topLevelLinks).toEqual(['Sobre Nós', 'Artigos']);
  });
});
