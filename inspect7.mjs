import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5180', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const r = await page.evaluate(() => {
  const d = document.createElement('div');
  d.style.position='absolute'; d.style.visibility='hidden';
  document.body.appendChild(d);
  const out = {};
  const classes = ['text-gray-400','text-gray-500','text-gray-600','text-gray-700','text-gray-800','text-gray-900','text-primary','text-site-accent','text-site-body','text-site-heading','text-site-link','text-muted-foreground','text-foreground'];
  for (const c of classes) { d.className = c; out[c] = getComputedStyle(d).color; }
  document.body.removeChild(d);
  return out;
});
console.log(JSON.stringify(r, null, 2));
await browser.close();
