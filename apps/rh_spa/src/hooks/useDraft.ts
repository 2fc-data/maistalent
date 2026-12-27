import { useEffect, useState } from 'react';

const PREFIX = 'maistalent:draft:';

/**
 * F41 — rascunho de formulário persistido em sessionStorage.
 *
 * Um refresh no meio do preenchimento (ou um erro de rede que recarrega a
 * página) não pode perder o que o usuário já digitou. O rascunho vive só na
 * aba atual (sessionStorage), é removido quando todos os campos ficam vazios
 * (envio bem-sucedido → `clear()`) e degrada em silêncio quando o storage
 * está indisponível (modo privado / cota).
 */
export function useDraft<T extends Record<string, string>>(key: string, initial: T) {
  const storageKey = PREFIX + key;

  const [value, setValue] = useState<T>(() => {
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) return { ...initial, ...(JSON.parse(raw) as Partial<T>) };
    } catch {
      // storage indisponível ou JSON corrompido — segue com o inicial
    }
    return initial;
  });

  useEffect(() => {
    try {
      if (Object.values(value).every((v) => v === '')) {
        sessionStorage.removeItem(storageKey);
      } else {
        sessionStorage.setItem(storageKey, JSON.stringify(value));
      }
    } catch {
      // modo privado / cota excedida — sem rascunho, sem erro
    }
  }, [storageKey, value]);

  const clear = () => setValue(initial);

  return [value, setValue, clear] as const;
}
