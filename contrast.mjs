function oklchToRgb(l, c, h) {
  const hRad = (h * Math.PI) / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const l2 = l_ ** 3;
  const m2 = m_ ** 3;
  const s2 = s_ ** 3;
  let r = +4.0767416621 * l2 - 3.3077115913 * m2 + 0.2309699292 * s2;
  let g = -1.2684380046 * l2 + 2.6097574011 * m2 - 0.3413193965 * s2;
  let bl = -0.0041960863 * l2 - 0.7034186147 * m2 + 1.707614701 * s2;
  const gamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(Math.max(v, 0), 1 / 2.4) - 0.055);
  r = gamma(r);
  g = gamma(g);
  bl = gamma(bl);
  const clip = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
  const hex = (v) => clip(v).toString(16).padStart(2, '0');
  return '#' + hex(r) + hex(g) + hex(bl);
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function lum(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  const f = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratio(fg, bg) {
  const l1 = lum(fg);
  const l2 = lum(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const teal = oklchToRgb(0.7936, 0.0686, 194.68); // #86cac9 primary
const soft = '#f3f3f3';
console.log('primary:', teal);

// candidates for --color-primary-foreground (dark text on teal #86cac9)
const fgCandidates = [
  ['oklch(0.5408 0.008 355.01) current', oklchToRgb(0.5408, 0.008, 355.01)],
  ['oklch(0.42 0.01 355)', oklchToRgb(0.42, 0.01, 355)],
  ['oklch(0.36 0.01 355)', oklchToRgb(0.36, 0.01, 355)],
  ['oklch(0.32 0.01 355)', oklchToRgb(0.32, 0.01, 355)],
  ['oklch(0.30 0.01 355)', oklchToRgb(0.3, 0.01, 355)],
  ['oklch(0.28 0.01 355)', oklchToRgb(0.28, 0.01, 355)],
  ['site-heading #383838', '#383838'],
  ['site-button #2f2f2f', '#2f2f2f'],
];
console.log('\n-- on primary bg #86cac9 (need >=4.5) --');
for (const [name, hex] of fgCandidates) console.log(name, hex, ratio(hex, teal).toFixed(2));

// candidates for the 97% teal-on-soft (need >=3 for large text, prefer >=4.5)
console.log('\n-- teal variants on #f3f3f3 (need >=3 large, >=4.5 body) --');
const tealCandidates = [
  ['primary #86cac9', teal],
  ['site-accent #7cd8d0', '#7cd8d0'],
  ['oklch(0.60 0.09 195)', oklchToRgb(0.6, 0.09, 195)],
  ['oklch(0.55 0.09 195)', oklchToRgb(0.55, 0.09, 195)],
  ['oklch(0.52 0.09 195)', oklchToRgb(0.52, 0.09, 195)],
  ['oklch(0.50 0.09 195)', oklchToRgb(0.5, 0.09, 195)],
  ['oklch(0.48 0.08 195)', oklchToRgb(0.48, 0.08, 195)],
  ['oklch(0.45 0.08 195)', oklchToRgb(0.45, 0.08, 195)],
];
for (const [name, hex] of tealCandidates) console.log(name, hex, ratio(hex, soft).toFixed(2));

// gray-500 on soft
console.log('\n-- gray/body candidates on #f3f3f3 (need >=4.5) --');
const grays = [
  ['gray-500 #6a7282 (current)', '#6a7282'],
  ['site-body #727272', '#727272'],
  ['site-link #545454', '#545454'],
  ['muted-fg #5d6565', '#5d6565'],
  ['oklch(0.52 0.01 195)', oklchToRgb(0.52, 0.01, 195)],
  ['oklch(0.50 0.01 195)', oklchToRgb(0.5, 0.01, 195)],
];
for (const [name, hex] of grays) console.log(name, hex, ratio(hex, soft).toFixed(2));
