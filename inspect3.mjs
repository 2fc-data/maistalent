import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5180', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

const results = await page.evaluate(() => {
  const out = {};
  // create hidden elements to force color computation of vars
  const div = document.createElement('div');
  div.style.position = 'absolute';
  div.style.visibility = 'hidden';
  document.body.appendChild(div);
  const pairs = {
    'primary': 'var(--primary)',
    'primary-foreground': 'var(--primary-foreground)',
    'foreground': 'var(--foreground)',
    'muted-fg': 'var(--muted-foreground)',
    'card-fg': 'var(--card-foreground)',
    'secondary-fg': 'var(--secondary-foreground)',
    'secondary': 'var(--secondary)',
    'site-accent': 'var(--color-site-accent)',
    'site-body': 'var(--color-site-body)',
    'site-heading': 'var(--color-site-heading)',
  };
  for (const [k, v] of Object.entries(pairs)) {
    div.style.color = v;
    out[k] = div.style.color;
    out[k + '_computed'] = getComputedStyle(div).color;
  }
  document.body.removeChild(div);
  return out;
});

console.log(JSON.stringify(results, null, 2));
await browser.close();
