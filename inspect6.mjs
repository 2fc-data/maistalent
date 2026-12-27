import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const routes = ['/', '/contato', '/recolocacao', '/servicos', '/mentoria-de-carreira', '/em-busca-de-recrutamento', '/artigos', '/login', '/politica-de-privacidade', '/contratamos-talentos', '/etapas-do-projeto'];

for (const route of routes) {
  try {
    await page.goto('http://localhost:5180' + route, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(800);
    const results = await page.evaluate(() => {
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
      const targets = new Set(['#736d6f', '#86cac9', '#6a7282']);
      const out = [];
      for (const el of document.querySelectorAll('*')) {
        const fg = parseRgb(getComputedStyle(el).color);
        if (!targets.has(fg)) continue;
        const direct = Array.from(el.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
        if (!direct) continue;
        const bg = getBg(el);
        out.push({ tag: el.tagName, cls: (el.className?.toString?.() || '').slice(0, 180), text: direct.slice(0, 70), fg, bg });
      }
      return out;
    });
    if (results.length) {
      console.log('=== ' + route + ' ===');
      for (const r of results) console.log(JSON.stringify(r));
    }
  } catch (e) { console.log('SKIP ' + route + ': ' + e.message.slice(0,80)); }
}
await browser.close();
