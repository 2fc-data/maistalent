import { test, expect } from '@playwright/test';

async function fillForm(page: import('@playwright/test').Page) {
  await page.goto('/contato');
  await page.getByPlaceholder('Nome*').fill('Maria Silva');
  await page.getByPlaceholder('Email*').fill('maria@example.com');
  await page.getByPlaceholder('Assunto*').fill('Consultoria de RH');
  await page.getByPlaceholder('Mensagem*').fill('Gostaria de mais informações sobre os serviços.');
}

test('envio com sucesso exibe o painel de confirmação', async ({ page }) => {
  await page.route('**/contact**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    }),
  );

  await fillForm(page);
  await page.getByRole('button', { name: 'Enviar' }).click();

  await expect(page.getByText('Mensagem enviada!')).toBeVisible();
  await expect(page.getByText('Obrigado pelo contato. Responderemos em breve.')).toBeVisible();
});

test('resposta 400 exibe a mensagem em role="alert"', async ({ page }) => {
  await page.route('**/contact**', (route) =>
    route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Dados inválidos' }),
    }),
  );

  await fillForm(page);
  await page.getByRole('button', { name: 'Enviar' }).click();

  await expect(page.getByRole('alert')).toContainText('Dados inválidos');
});
