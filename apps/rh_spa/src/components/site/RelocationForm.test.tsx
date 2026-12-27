import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { RelocationForm } from './RelocationForm';

const postMock = vi.fn();
vi.mock('@/services/api', () => ({
  api: { post: (...args: unknown[]) => postMock(...args) },
}));

async function fillAndSubmit() {
  render(
      <MemoryRouter>
        <RelocationForm />
      </MemoryRouter>,
    );
  await userEvent.type(screen.getByPlaceholderText('Nome*'), 'Maria');
  await userEvent.type(screen.getByPlaceholderText('Email*'), 'maria@example.com');
  await userEvent.type(screen.getByPlaceholderText('Telefone*'), '(17) 99999-0000');
  await userEvent.type(screen.getByPlaceholderText('Cargo atual*'), 'Analista');
  await userEvent.type(screen.getByPlaceholderText('Área desejada*'), 'RH');
  await userEvent.type(screen.getByPlaceholderText('Experiência*'), '10 anos');
  await userEvent.click(screen.getByRole('checkbox'));
  await userEvent.click(screen.getByRole('button', { name: /^enviar$/i }));
}

describe('RelocationForm', () => {
  beforeEach(() => {
    postMock.mockReset();
    // F41 — o rascunho em sessionStorage não pode vazar entre testes
    sessionStorage.clear();
  });

  it('envia o payload do contrato RelocationDto para POST /contact/relocation', async () => {
    postMock.mockResolvedValue({});
    await fillAndSubmit();

    expect(postMock).toHaveBeenCalledWith('/contact/relocation', {
      name: 'Maria',
      email: 'maria@example.com',
      phone: '(17) 99999-0000',
      currentRole: 'Analista',
      targetArea: 'RH',
      experience: '10 anos',
    });
  });

  it('mostra mensagem de sucesso após o envio', async () => {
    postMock.mockResolvedValue({});
    render(
      <MemoryRouter>
        <RelocationForm />
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByPlaceholderText('Nome*'), 'Maria');
    await userEvent.type(screen.getByPlaceholderText('Email*'), 'maria@example.com');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: /^enviar$/i }));

    expect(await screen.findByText(/enviado com sucesso|obrigad/i)).toBeInTheDocument();
  });

  it('exibe erro em role=alert quando a API falha', async () => {
    postMock.mockRejectedValue({
      response: { data: { message: 'E-mail inválido' } },
    });
    await fillAndSubmit();

    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail inválido');
    // formulário continua visível para nova tentativa
    expect(screen.getByPlaceholderText('Nome*')).toBeInTheDocument();
  });

  it('desabilita o botão durante o envio', async () => {
    let resolvePost!: (value: unknown) => void;
    postMock.mockReturnValue(new Promise((resolve) => { resolvePost = resolve; }));
    render(
      <MemoryRouter>
        <RelocationForm />
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByPlaceholderText('Nome*'), 'Maria');
    await userEvent.type(screen.getByPlaceholderText('Email*'), 'maria@example.com');
    await userEvent.click(screen.getByRole('checkbox'));

    const button = screen.getByRole('button', { name: /enviar/i });
    await userEvent.click(button);

    expect(button).toBeDisabled();
    resolvePost({});
    expect(await screen.findByText(/enviado com sucesso|obrigad/i)).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  it('F41: preserva o rascunho no sessionStorage entre montagens', async () => {
    const { unmount } = render(
      <MemoryRouter>
        <RelocationForm />
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByPlaceholderText('Nome*'), 'Maria');
    await userEvent.type(screen.getByPlaceholderText('Cargo atual*'), 'Analista');
    unmount();

    render(
      <MemoryRouter>
        <RelocationForm />
      </MemoryRouter>,
    );
    expect(screen.getByPlaceholderText('Nome*')).toHaveValue('Maria');
    expect(screen.getByPlaceholderText('Cargo atual*')).toHaveValue('Analista');
  });

  it('F41: limpa o rascunho após envio bem-sucedido', async () => {
    postMock.mockResolvedValue({});
    await fillAndSubmit();

    expect(await screen.findByText(/enviado com sucesso|obrigad/i)).toBeInTheDocument();
    expect(sessionStorage.getItem('maistalent:draft:recolocacao')).toBeNull();
  });
});
