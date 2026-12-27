import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5180', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const results = await page.evaluate(() => {
  function toHex(rgb) {
    const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return rgb;
    return '#' + [m[1], m[2], m[3]].map(x => Number(x).toString(16).padStart(2, '0')).join('');
  }
  function getBg(el) {
    let cur = el;
    while (cur) {
      const bg = getComputedStyle(cur).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return toHex(bg);
      cur = cur.parentElement;
    }
    return '#ffffff';
  }
  const targets = new Set(['#86cac9', '#736d6f', '#6a7282']);
  const out = [];
  const all = document.querySelectorAll('*');
  for (const el of all) {
    const cs = getComputedStyle(el);
    const fg = toHex(cs.color);
    if (!targets.has(fg)) continue;
    // only elements with direct text
    const directText = Array.from(el.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
    if (!directText) continue;
    const bg = getBg(el);
    out.push({
      tag: el.tagName,
      cls: el.className?.toString?.().slice(0, 120),
      text: directText.slice(0, 60),
      fg, bg,
      path: (() => { let p = el; const parts = []; for (let i=0;i<4 && p;i++){ parts.unshift(p.tagName.toLowerCase() + (p.className ? '.' + p.className.toString().split(' ').slice(0,2).join('.') : '')); p = p.parentElement; } return parts.join(' > '); })(),
    });
  }
  return { out, bodyBg: getComputedStyle(document.body).backgroundColor };
});

console.log(JSON.stringify(results, null, 2));
await browser.close();
