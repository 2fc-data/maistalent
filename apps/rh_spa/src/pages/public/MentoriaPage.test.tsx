import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { MentoriaPage } from './MentoriaPage';

function renderPage() {
  return render(
    <MemoryRouter>
      <MentoriaPage />
    </MemoryRouter>,
  );
}

describe('MentoriaPage', () => {
  it('renderiza o h1 do alvo', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: /mentoria de carreira/i }),
    ).toBeInTheDocument();
  });

  it('reproduz as seções reais do alvo', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 2, name: /o que é coaching/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /como funciona o coaching/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /os tipos de coaching/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /benefícios de contratar um coach/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /especialidades/i })).toBeInTheDocument();
    expect(screen.getByText(/coaching de carreira/i)).toBeInTheDocument();
  });

  it('possui CTA para /contato', () => {
    renderPage();
    expect(screen.getByRole('link', { name: /fale conosco|entre em contato|saiba mais/i })).toHaveAttribute(
      'href',
      '/contato',
    );
  });
});
