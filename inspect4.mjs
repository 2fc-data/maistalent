import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5180', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const results = await page.evaluate(() => {
  const ctx = document.createElement('canvas').getContext('2d');
  function oklchToHex(l, c, h) {
    ctx.fillStyle = `oklch(${l} ${c} ${h})`;
    const s = ctx.fillStyle; // hex or rgb
    // parse to rgb
    if (s.startsWith('#')) {
      const hex = s.slice(1);
      return '#' + hex.toLowerCase();
    }
    const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return s;
    return '#' + [m[1], m[2], m[3]].map(x => Number(x).toString(16).padStart(2, '0')).join('');
  }
  return {
    primary: oklchToHex(0.7936, 0.0686, 194.68),
    foreground: oklchToHex(0.5408, 0.008, 355.01),
    mutedFg: oklchToHex(0.50, 0.01, 195),
    cardFg: oklchToHex(0.40, 0.01, 195),
    secondaryFg: oklchToHex(0.42, 0.01, 195),
    secondary: oklchToHex(0.96, 0.006, 195),
    siteAccent: oklchToHex(0.7936, 0.0686, 194.68), // no, use actual
  };
});

console.log(JSON.stringify(results, null, 2));
await browser.close();
