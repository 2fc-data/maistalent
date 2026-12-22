import { describe, it, expect } from 'vitest';
import { sanitizeHtml, stripHtml } from './sanitize';

describe('sanitizeHtml', () => {
  it('remove tags <script> e seu conteúdo', () => {
    const out = sanitizeHtml('<p>ok</p><script>alert(1)</script>');
    expect(out).not.toContain('<script');
    expect(out).not.toContain('alert(1)');
    expect(out).toContain('<p>ok</p>');
  });

  it('remove handlers on* e javascript: em href, preserva style inline', () => {
    const out = sanitizeHtml(
      '<a href="javascript:alert(1)" onclick="evil()">link</a>' +
        '<img src="x.jpg" onerror="evil()">' +
        '<p style="color: red;">texto</p>',
    );
    expect(out).not.toContain('onclick');
    expect(out).not.toContain('onerror');
    expect(out).not.toContain('javascript:');
    expect(out).toContain('style=');
    expect(out).toContain('color: red');
    expect(out).toContain('src="x.jpg"');
  });

  it('preserva a estrutura tipica de post do WordPress', () => {
    const input =
      '<h2>Titulo</h2><p><strong>forte</strong> e <em>suave</em></p>' +
      '<img src="https://exemplo/img.jpg" alt="foto"><ul><li>item</li></ul>';
    const out = sanitizeHtml(input);
    expect(out).toContain('<h2>Titulo</h2>');
    expect(out).toContain('<strong>forte</strong>');
    expect(out).toContain('<em>suave</em>');
    expect(out).toContain('<img src="https://exemplo/img.jpg" alt="foto">');
    expect(out).toContain('<li>item</li>');
  });

  it('desempacota tags fora da allowlist preservando o texto', () => {
    const out = sanitizeHtml('<marquee>rola</marquee><p>fica</p>');
    expect(out).not.toContain('<marquee');
    expect(out).toContain('rola');
    expect(out).toContain('<p>fica</p>');
  });
});

describe('stripHtml', () => {
  it('converte HTML em texto puro decodificando entidades', () => {
    expect(stripHtml('<p>Ol&#8217; Mundo</p>')).toBe('Ol\u2019 Mundo');
    expect(stripHtml('<p>a</p><p>b</p>')).toBe('a b');
    expect(stripHtml('texto <strong>negrito</strong>')).toBe('texto negrito');
  });
});
