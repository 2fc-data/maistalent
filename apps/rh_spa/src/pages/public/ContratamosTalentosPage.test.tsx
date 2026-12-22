import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { ContratamosTalentosPage } from './ContratamosTalentosPage';

function renderPage() {
  return render(
    <MemoryRouter>
      <ContratamosTalentosPage />
    </MemoryRouter>,
  );
}

describe('ContratamosTalentosPage', () => {
  it('renderiza o h1 do alvo (página vazia no alvo, apenas título)', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: /contratamos talentos/i }),
    ).toBeInTheDocument();
  });

  it('possui CTA mínimo para /contato', () => {
    renderPage();
    expect(screen.getByRole('link', { name: /contato|fale conosco/i })).toHaveAttribute(
      'href',
      '/contato',
    );
  });
});
