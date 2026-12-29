import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { MentoriaPage } from './MentoriaPage';
import { site } from '@/data/site';

function renderPage() {
  return render(
    <MemoryRouter>
      <MentoriaPage />
    </MemoryRouter>,
  );
}

describe('MentoriaPage', () => {
  it('renderiza o h1 do alvo sobre o banner', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: /mentoria de carreira/i }),
    ).toBeInTheDocument();
  });

  it('reproduz a introdução e a definição de Carreira Ouro do alvo', () => {
    renderPage();
    expect(screen.getByText(/eu te entendo, já vivi algo muito parecido/i)).toBeInTheDocument();
    expect(
      screen.getByText(/escolhi as melhores ferramentas de autoconhecimento/i),
    ).toBeInTheDocument();
    expect(screen.getByText('Carreira Ouro:')).toBeInTheDocument();
    expect(
      screen.getByText(/é uma mentoria que irá lhe proporcionar um olhar interno/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/programa de 8 encontros/i)).toBeInTheDocument();
  });

  it('reproduz os 10 itens de público da mentoria', () => {
    renderPage();
    expect(
      screen.queryByRole('heading', { level: 2, name: /o que é coaching/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/a carreira ouro é para você que:/i)).toBeInTheDocument();

    for (const item of site.mentoria.audience) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }
    expect(screen.getAllByRole('listitem')).toHaveLength(site.mentoria.audience.length);
  });

  it('exibe o telefone de contato transcrevido', () => {
    renderPage();
    expect(screen.getByText(/telefone \(17\) 997197078/i)).toBeInTheDocument();
  });

  it('possui CTA de WhatsApp', () => {
    renderPage();
    const cta = screen.getByRole('link', { name: /conversar no whatsapp/i });
    expect(cta).toHaveAttribute('href', `https://wa.me/${site.whatsapp}`);
    expect(cta).toHaveAttribute('target', '_blank');
  });

  it('exibe a foto de Liriani Guardiano', () => {
    renderPage();
    expect(screen.getByAltText('Liriani Guardiano')).toBeInTheDocument();
  });
});
