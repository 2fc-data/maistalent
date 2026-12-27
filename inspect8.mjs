import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto('http://localhost:5180', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const r = await page.evaluate(() => {
  function parseRgb(c) {
    const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    return m ? `#${[m[1],m[2],m[3]].map(x=>Number(x).toString(16).padStart(2,'0')).join('')}` : null;
  }
  function getBg(el) {
    let cur = el;
    while (cur) {
      const bg = getComputedStyle(cur).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return parseRgb(bg);
      cur = cur.parentElement;
    }
    return '#ffffff';
  }
  const out = [];
  for (const el of document.querySelectorAll('p,span,h1,h2,h3,h4,a,div,li')) {
    const direct = Array.from(el.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
    if (!direct) continue;
    const fg = parseRgb(getComputedStyle(el).color);
    if (fg !== '#6a7282') continue;
    const bg = getBg(el);
    if (bg !== '#f3f3f3') continue;
    out.push({ tag: el.tagName, cls: (el.className?.toString?.()||'').slice(0,150), text: direct.slice(0,60), bg, parentBg: getBg(el.parentElement) });
  }
  // also find text-primary on soft
  for (const el of document.querySelectorAll('p,span,h1,h2,h3,h4,a,div,li')) {
    const direct = Array.from(el.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
    if (!direct) continue;
    const fg = parseRgb(getComputedStyle(el).color);
    if (fg !== '#86cac9') continue;
    const bg = getBg(el);
    out.push({ tag: el.tagName, cls: (el.className?.toString?.()||'').slice(0,150), text: direct.slice(0,60), fg, bg });
  }
  return out;
});
console.log(JSON.stringify(r, null, 2));
await browser.close();
