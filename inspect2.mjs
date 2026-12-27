import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5180', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

const results = await page.evaluate(() => {
  const out = {};
  const cs = getComputedStyle(document.documentElement);
  const vars = ['--primary', '--primary-foreground', '--background', '--foreground', '--muted-foreground', '--card-foreground', '--secondary', '--secondary-foreground', '--accent', '--accent-foreground'];
  for (const v of vars) {
    out[v] = cs.getPropertyValue(v).trim();
  }
  out['_primary-color'] = cs.getPropertyValue('--color-primary').trim();
  out['_primary-fg-color'] = cs.getPropertyValue('--color-primary-foreground').trim();
  out['_site-accent'] = cs.getPropertyValue('--color-site-accent').trim();
  out['_site-body'] = cs.getPropertyValue('--color-site-body').trim();
  out['_site-heading'] = cs.getPropertyValue('--color-site-heading').trim();
  out['_site-soft'] = cs.getPropertyValue('--color-site-soft').trim();

  // Find all text nodes with computed color and bg
  function getBg(el) {
    let cur = el;
    while (cur) {
      const bg = getComputedStyle(cur).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
      cur = cur.parentElement;
    }
    return 'rgb(255, 255, 255)';
  }
  const found = [];
  const els = document.querySelectorAll('p,span,div,li,h1,h2,h3,h4,h5,h6,a,button');
  for (const el of els) {
    const direct = Array.from(el.childNodes).filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
    if (!direct) continue;
    const cs2 = getComputedStyle(el);
    const fg = cs2.color;
    const bg = getBg(el);
    if (fg === bg) continue;
    // compute relative luminance contrast
    function parseRgb(c) {
      const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
    }
    const rf = parseRgb(fg), rb = parseRgb(bg);
    if (!rf || !rb) continue;
    function lum([r,g,b]) {
      const f = v => { v /= 255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); };
      return 0.2126*f(r) + 0.7152*f(g) + 0.0722*f(b);
    }
    const l1 = lum(rf), l2 = lum(rb);
    const ratio = (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
    if (ratio < 3.0) {
      found.push({
        tag: el.tagName,
        cls: el.className?.toString?.().slice(0,150),
        text: direct.slice(0,80),
        fg, bg, ratio: Math.round(ratio*100)/100,
        fs: cs2.fontSize, fw: cs2.fontWeight,
      });
    }
  }
  return { vars: out, lowContrast: found };
});

console.log(JSON.stringify(results, null, 2));
await browser.close();
