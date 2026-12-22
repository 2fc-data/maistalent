/**
 * Sanitizador de HTML vindo do WordPress — sem dependências novas.
 * Allowlist de tags/atributos + DOMParser (disponível no browser e no jsdom).
 */

const ALLOWED_TAGS = new Set([
  'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'b', 'em', 'i', 'u', 's', 'strike', 'del', 'ins',
  'a', 'img', 'br', 'hr', 'span', 'div', 'small', 'mark', 'sub', 'sup',
  'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'blockquote', 'pre', 'code', 'samp', 'kbd', 'var', 'abbr', 'cite', 'q',
  'figure', 'figcaption',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'col', 'colgroup',
  'section', 'article', 'header', 'footer', 'main', 'aside', 'details', 'summary',
]);

/** Tags removidas por completo (conteúdo também). */
const DROP_TAGS = new Set([
  'script', 'style', 'iframe', 'object', 'embed', 'noscript', 'template',
  'svg', 'math', 'form', 'input', 'button', 'select', 'textarea', 'meta',
  'link', 'base', 'audio', 'video', 'source', 'track', 'canvas', 'applet',
  'frame', 'frameset',
]);

const ALLOWED_ATTRS = new Set([
  'href', 'src', 'alt', 'title', 'width', 'height', 'class', 'style',
  'target', 'rel', 'loading', 'colspan', 'rowspan', 'scope', 'start',
  'type', 'dir', 'lang', 'align',
]);

/** URL segura? Remove javascript:/vbscript: e data: (exceto data:image em img). */
function isSafeUrl(value: string, allowDataImage = false): boolean {
  // remove espaos em branco antes de comparar (bypass "java\tscript:")
  const cleaned = value.replace(/\s+/g, '').toLowerCase();
  if (cleaned.startsWith('javascript:') || cleaned.startsWith('vbscript:')) return false;
  if (cleaned.startsWith('data:')) {
    return allowDataImage && cleaned.startsWith('data:image/');
  }
  return true;
}

function sanitizeAttributes(el: Element): void {
  for (const attr of Array.from(el.attributes)) {
    const name = attr.name.toLowerCase();
    if (!ALLOWED_ATTRS.has(name)) {
      el.removeAttribute(attr.name);
      continue;
    }
    if (name === 'href' && !isSafeUrl(attr.value)) {
      el.removeAttribute(attr.name);
    } else if (name === 'src' && !isSafeUrl(attr.value, true)) {
      el.removeAttribute(attr.name);
    }
  }
}

function sanitizeChildren(node: Element): void {
  for (const child of Array.from(node.children)) {
    // profundidade primeiro: a subárvore fica limpa antes de qualquer movimento
    sanitizeChildren(child);
    const tag = child.tagName.toLowerCase();
    if (DROP_TAGS.has(tag)) {
      child.remove();
      continue;
    }
    if (!ALLOWED_TAGS.has(tag)) {
      // fora da allowlist: desempacota preservando o conteúdo já sanitizado
      while (child.firstChild) node.insertBefore(child.firstChild, child);
      child.remove();
      continue;
    }
    sanitizeAttributes(child);
  }
}

/** Sanitiza HTML permitindo apenas tags/atributos seguros (render com dangerouslySetInnerHTML). */
export function sanitizeHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  sanitizeChildren(doc.body);
  return doc.body.innerHTML;
}

/** Converte HTML em texto puro (títulos/excerpts), decodificando entidades. */
export function stripHtml(html: string): string {
  const withSpaces = html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|pre|figcaption)>/gi, ' ');
  const doc = new DOMParser().parseFromString(withSpaces, 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
}
