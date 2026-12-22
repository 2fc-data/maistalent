import { test, expect } from '@playwright/test';

test('rota inexistente exibe 404 com link de volta para a home', async ({ page }) => {
  await page.goto('/pagina-que-nao-existe');

  await expect(page.getByRole('heading', { level: 1, name: '404' })).toBeVisible();
  await expect(
    page.getByRole('heading', { level: 3, name: 'Página não encontrada' }),
  ).toBeVisible();

  const backLink = page.getByRole('link', { name: 'Ou volte à Homepage' });
  await expect(backLink).toBeVisible();
  await backLink.click();

  await expect(page).toHaveURL('/');
  await expect(page.locator('h1').first()).toBeVisible();
});
