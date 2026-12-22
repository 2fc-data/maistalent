import { test, expect } from '@playwright/test';

/** Fixture do WP REST API — título distinto do fallback estático. */
const fixturePosts = [
  {
    slug: 'post-de-fixture-e2e',
    title: { rendered: 'Post de Fixture E2E' },
    date: '2026-01-05T10:00:00',
    excerpt: { rendered: '<p>Post criado pelo teste.</p>' },
    content: { rendered: '<p>Conteúdo da fixture.</p>' },
    categories: [48],
    _embedded: { 'wp:featuredmedia': [{ source_url: 'https://example.com/cover.jpg' }] },
  },
];

const fixtureCategories = [{ id: 48, slug: 'artigos', name: 'Artigos' }];

test('listagem renderiza os posts vindos da API', async ({ page }) => {
  await page.route('**/wp-json/wp/v2/posts**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(fixturePosts),
    }),
  );
  await page.route('**/wp-json/wp/v2/categories**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(fixtureCategories),
    }),
  );

  await page.goto('/artigos');
  await expect(page.getByText('Post de Fixture E2E')).toBeVisible();
});

test('API indisponível cai no fallback estático versionado', async ({ page }) => {
  await page.route('**/wp-json/**', (route) => route.abort());

  await page.goto('/artigos');
  // posts.json versionado no repositório
  await expect(page.getByText('Aplicando o Círculo de Zorro')).toBeVisible();
  await expect(page.getByText('Post de Fixture E2E')).toHaveCount(0);
});
