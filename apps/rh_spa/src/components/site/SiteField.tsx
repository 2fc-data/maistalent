/**
 * F32 — estilo canônico de campo do site institucional.
 * Antes: inputClass duplicado em RelocationForm e ContatoPage (mais o
 * inputCls do template shadcn, que continua valendo só para auth/dashboard).
 */
export const siteInputClass =
  'mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-sm focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';

export const siteLabelClass = 'block text-sm font-medium text-site-heading';

interface SiteFieldProps {
  id: string;
  label: string;
  /** Dica curta exibida abaixo do campo (F44) */
  hint?: string;
  required?: boolean;
  type?: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  textarea?: boolean;
  rows?: number;
}

export function SiteField({
  id,
  label,
  hint,
  required,
  type = 'text',
  value,
  onValueChange,
  placeholder,
  autoComplete,
  textarea,
  rows,
}: SiteFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className={siteLabelClass}>
        {label}
        {required ? ' *' : ''}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={rows}
          required={required}
          placeholder={placeholder}
          value={value}
          aria-describedby={hintId}
          onChange={(e) => onValueChange(e.target.value)}
          className={siteInputClass}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          aria-describedby={hintId}
          autoComplete={autoComplete}
          onChange={(e) => onValueChange(e.target.value)}
          className={siteInputClass}
        />
      )}
      {hint && (
        <p id={hintId} className="mt-1 text-xs text-site-link">
          {hint}
        </p>
      )}
    </div>
  );
}
