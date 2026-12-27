import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ContatoPage } from './ContatoPage';

const { postMock } = vi.hoisted(() => ({ postMock: vi.fn() }));

vi.mock('@/services/api', () => ({
  api: { post: postMock },
}));

async function fillAndSubmit() {
  render(
      <MemoryRouter>
        <ContatoPage />
      </MemoryRouter>,
    );
  await userEvent.type(screen.getByPlaceholderText('Nome*'), 'Maria');
  await userEvent.type(screen.getByPlaceholderText('Email*'), 'maria@example.com');
  await userEvent.type(screen.getByPlaceholderText('Assunto*'), 'Contato site');
  await userEvent.type(screen.getByPlaceholderText('Mensagem*'), 'Olá');
  await userEvent.click(screen.getByRole('checkbox'));
  await userEvent.click(screen.getByRole('button', { name: /enviar/i }));
}

describe('ContatoPage', () => {
  beforeEach(() => {
    postMock.mockReset();
    // F41 — o rascunho em sessionStorage não pode vazar entre testes
    sessionStorage.clear();
  });

  it('reproduz os campos do site original (placeholders Nome*, Email*, Assunto*, Mensagem*)', () => {
    render(
      <MemoryRouter>
        <ContatoPage />
      </MemoryRouter>,
    );

    expect(screen.getByPlaceholderText('Nome*')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email*')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Assunto*')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Mensagem*')).toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/telefone/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/empresa/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^enviar$/i })).toBeInTheDocument();
    // F19 — consentimento LGPD obrigatório com link para a política
    const consent = screen.getByRole('checkbox') as HTMLInputElement;
    expect(consent).toBeRequired();
    expect(screen.getByRole('link', { name: /política de privacidade/i })).toHaveAttribute(
      'href',
      '/politica-de-privacidade',
    );
  });

  it('envia subject no payload (contrato do ContactDto)', async () => {
    postMock.mockResolvedValue({ data: {} });

    await fillAndSubmit();

    expect(postMock).toHaveBeenCalledTimes(1);
    const [url, body] = postMock.mock.calls[0];
    expect(url).toBe('/contact');
    expect(body).toMatchObject({
      name: 'Maria',
      email: 'maria@example.com',
      subject: 'Contato site',
      message: 'Olá',
    });
  });

  it('mostra estado de sucesso quando a API responde', async () => {
    postMock.mockResolvedValue({ data: {} });

    await fillAndSubmit();

    expect(await screen.findByText(/mensagem enviada/i)).toBeInTheDocument();
  });

  it('mostra erro quando a API falha (role=alert)', async () => {
    postMock.mockRejectedValue({
      response: { data: { message: ['Assunto é obrigatório'] } },
    });

    await fillAndSubmit();

    expect(await screen.findByRole('alert')).toHaveTextContent(/obrigat/i);
    // o formulário continua visível para nova tentativa
    expect(screen.getByPlaceholderText('Assunto*')).toBeInTheDocument();
  });

  it('desabilita o botão durante o envio', async () => {
    postMock.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ data: {} }), 50)),
    );

    render(
      <MemoryRouter>
        <ContatoPage />
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByPlaceholderText('Nome*'), 'Maria');
    await userEvent.type(screen.getByPlaceholderText('Email*'), 'maria@example.com');
    await userEvent.type(screen.getByPlaceholderText('Assunto*'), 'Contato site');
    await userEvent.type(screen.getByPlaceholderText('Mensagem*'), 'Olá');
    await userEvent.click(screen.getByRole('checkbox'));

    const button = screen.getByRole('button', { name: /enviar/i });
    await userEvent.click(button);

    expect(screen.getByRole('button', { name: /enviando/i })).toBeDisabled();
  });

  it('F41: preserva o rascunho no sessionStorage entre montagens', async () => {
    const { unmount } = render(
      <MemoryRouter>
        <ContatoPage />
      </MemoryRouter>,
    );
    await userEvent.type(screen.getByPlaceholderText('Nome*'), 'Maria');
    await userEvent.type(screen.getByPlaceholderText('Assunto*'), 'Orçamento');
    unmount();

    render(
      <MemoryRouter>
        <ContatoPage />
      </MemoryRouter>,
    );
    expect(screen.getByPlaceholderText('Nome*')).toHaveValue('Maria');
    expect(screen.getByPlaceholderText('Assunto*')).toHaveValue('Orçamento');
  });

  it('F41: limpa o rascunho após envio bem-sucedido', async () => {
    postMock.mockResolvedValue({ data: {} });

    await fillAndSubmit();

    expect(await screen.findByText(/mensagem enviada/i)).toBeInTheDocument();
    expect(sessionStorage.getItem('maistalent:draft:contato')).toBeNull();
  });
});
