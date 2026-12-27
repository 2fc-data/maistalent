import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto('http://localhost:5180', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const r = await page.evaluate(() => {
  function getBg(el) {
    let cur = el;
    while (cur) {
      const bg = getComputedStyle(cur).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
      cur = cur.parentElement;
    }
    return 'rgb(255, 255, 255)';
  }
  const out = [];
  for (const el of document.querySelectorAll('*')) {
    const direct = Array.from(el.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
    if (!direct) continue;
    const cs = getComputedStyle(el);
    const fg = cs.color;
    const bg = getBg(el);
    if (fg.includes('0.551') && bg.includes('243, 243, 243')) {
      out.push({ kind: 'gray500-on-soft', tag: el.tagName, cls: (el.className?.toString?.()||'').slice(0,160), text: direct.slice(0,70) });
    }
    if (fg.includes('0.7936') && bg.includes('243, 243, 243')) {
      out.push({ kind: 'primary-on-soft', tag: el.tagName, cls: (el.className?.toString?.()||'').slice(0,160), text: direct.slice(0,70) });
    }
    if (fg.includes('0.5408') && bg.includes('134, 202, 201')) {
      out.push({ kind: 'fg-on-primary', tag: el.tagName, cls: (el.className?.toString?.()||'').slice(0,160), text: direct.slice(0,70) });
    }
  }
  return out;
});
console.log(JSON.stringify(r, null, 2));
await browser.close();
