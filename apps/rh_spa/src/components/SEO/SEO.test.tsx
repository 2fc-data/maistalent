import { render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { describe, it, expect } from 'vitest';
import { SEO } from './SEO';

function renderSEO(ui: React.ReactElement) {
  return render(<HelmetProvider>{ui}</HelmetProvider>);
}

describe('SEO', () => {
  it('usa a marca Mais Talent no título (não "RH Consultoria")', async () => {
    renderSEO(<SEO title="Sobre Nós" />);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(document.title).toContain('Mais Talent');
    expect(document.title).not.toContain('RH Consultoria');
    expect(document.title).toContain('Sobre Nós');
  });

  it('description padrão é institucional (sem "Advocacia")', async () => {
    renderSEO(<SEO title="Sobre Nós" />);
    await new Promise((resolve) => setTimeout(resolve, 0));
    const meta = document.querySelector('meta[name="description"]');
    expect(meta?.getAttribute('content')).toBeTruthy();
    expect(meta?.getAttribute('content')).not.toMatch(/advocacia/i);
    expect(meta?.getAttribute('content')).toMatch(/recrutamento|seleção|consultoria/i);
  });

  it('canonical aponta para o domínio www.maistalent.com.br', async () => {
    renderSEO(<SEO title="X" canonical="/sobre" description="d" image="/og.png" />);
    await new Promise((resolve) => setTimeout(resolve, 0));
    const link = document.querySelector('link[rel="canonical"]');
    expect(link?.getAttribute('href')).toBe('https://www.maistalent.com.br/sobre');
    const ogImage = document.querySelector('meta[property="og:image"]');
    expect(ogImage?.getAttribute('content')).toContain('/og.png');
  });

  it('renderiza JSON-LD quando jsonLd é informado', async () => {
    renderSEO(<SEO title="X" jsonLd={{ '@type': 'Organization', name: 'Mais Talent' }} />);
    await new Promise((resolve) => setTimeout(resolve, 0));
    const script = document.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(script?.textContent).toContain('Mais Talent');
  });
});
