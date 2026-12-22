import { test, expect } from '@playwright/test';

const pages = [
  '/',
  '/sobre',
  '/servicos',
  '/mentoria-de-carreira',
  '/em-busca-de-recolocacao',
  '/para-clientes/etapas-do-projeto',
  '/para-clientes/contratamos-talentos',
  '/artigos',
  '/contato',
];

test.describe('navegação pública', () => {
  for (const path of pages) {
    test(`${path} responde 200 com h1 visível`, async ({ page }) => {
      // hermético: bloqueia chamadas ao WP (blog busca conteúdo em runtime)
      await page.route('**/wp-json/**', (route) => route.abort());
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1').first()).toBeVisible();
    });
  }

  test('rota inválida exibe a página 404', async ({ page }) => {
    await page.goto('/rota-invalida');
    await expect(page.getByRole('heading', { level: 1, name: '404' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: 'Página não encontrada' })).toBeVisible();
  });
});
