import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { RecolocacaoPage } from './RecolocacaoPage';

function renderPage() {
  return render(
    <MemoryRouter>
      <RecolocacaoPage />
    </MemoryRouter>,
  );
}

describe('RecolocacaoPage', () => {
  it('renderiza o h1 do alvo', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: /em busca de recolocação/i }),
    ).toBeInTheDocument();
  });

  it('reproduz o conteúdo real do alvo', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 3, name: /processo de recolocação profissional/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/passo a passo do processo/i)).toBeInTheDocument();
    expect(screen.getByText(/Fase 10 – Fechamento do processo/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /o seu sucesso é nosso sucesso/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/depoimentos de nossos clientes/i)).toBeInTheDocument();
  });

  it('exibe o formulário de recolocação', () => {
    renderPage();
    expect(screen.getByRole('button', { name: /enviar/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/nome/i)).toBeInTheDocument();
  });
});
