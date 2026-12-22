import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { EtapasProjetoPage } from './EtapasProjetoPage';

function renderPage() {
  return render(
    <MemoryRouter>
      <EtapasProjetoPage />
    </MemoryRouter>,
  );
}

describe('EtapasProjetoPage', () => {
  it('renderiza o h1 e a legenda do alvo', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: /etapas do projeto/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/veja todas as fases/i)).toBeInTheDocument();
  });

  it('reproduz os destaques e as etapas reais do alvo', () => {
    renderPage();
    expect(screen.getByText(/identificação do perfil profissiográfico do cargo/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /primeira etapa: mapeamento de perfil/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /quarta etapa: indicação dos candidatos ao cliente/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /lembre-se\. estamos sempre à disposição/i }),
    ).toBeInTheDocument();
  });

  it('possui CTA para /contato', () => {
    renderPage();
    expect(screen.getByRole('link', { name: /^contato$/i })).toHaveAttribute('href', '/contato');
  });
});
