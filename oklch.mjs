function oklchToRgb(l, c, h) {
  const hRad = h * Math.PI / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);
  // OKLab -> LMS'
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.2914855480 * b;
  const l2 = l_ ** 3, m2 = m_ ** 3, s2 = s_ ** 3;
  // LMS' -> linear RGB
  let r = +4.0767416621 * l2 - 3.3077115913 * m2 + 0.2309699292 * s2;
  let g = -1.2684380046 * l2 + 2.6097574011 * m2 - 0.3413193965 * s2;
  let bl = -0.0041960863 * l2 - 0.7034186147 * m2 + 1.7076147010 * s2;
  // gamma
  const gamma = v => v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(Math.max(v, 0), 1 / 2.4) - 0.055;
  r = gamma(r); g = gamma(g); bl = gamma(bl);
  const clip = v => Math.max(0, Math.min(255, Math.round(v * 255)));
  const toHex = v => clip(v).toString(16).padStart(2, '0');
  return '#' + toHex(r) + toHex(g) + toHex(bl);
}

const names = {
  primary: [0.7936, 0.0686, 194.68],
  foreground: [0.5408, 0.008, 355.01],
  mutedFg: [0.50, 0.01, 195],
  cardFg: [0.40, 0.01, 195],
  secondaryFg: [0.42, 0.01, 195],
  secondary: [0.96, 0.006, 195],
  background: [0.997, 0, 0],
};
for (const [k, v] of Object.entries(names)) {
  console.log(k, oklchToRgb(...v));
}
