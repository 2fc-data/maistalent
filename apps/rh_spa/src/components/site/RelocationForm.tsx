import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, type ApiError } from '@/services/api';
import { SiteField } from '@/components/site/SiteField';
import { useDraft } from '@/hooks/useDraft';

function extractErrorMessage(err: unknown): string {
  const data = (err as ApiError)?.response?.data;
  const message = data?.message;
  if (Array.isArray(message)) return message.join(' ');
  if (typeof message === 'string' && message) return message;
  return 'Não foi possível enviar sua mensagem. Tente novamente.';
}

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  currentRole: '',
  targetArea: '',
  experience: '',
};

/**
 * Formulário de recolocação — delta deliberado do clone:
 * o site alvo não possui formulário nesta página.
 * Contrato: POST /contact/relocation (RelocationDto).
 */
export function RelocationForm() {
  // F41 — rascunho em sessionStorage: um refresh no meio do preenchimento
  // não pode perder os dados já informados (o critique Riley flagrou isso).
  const [formData, setFormData, clearDraft] = useDraft('recolocacao', initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof typeof initialFormData) => (value: string) =>
    setFormData({ ...formData, [key]: value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.post('/contact/relocation', formData);
      setSubmitted(true);
      clearDraft();
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // F27: foca o 1º campo inválido quando a validação nativa falha.
  // Usa validity.valid (e não querySelector(':invalid')) para não re-disparar
  // eventos invalid em cadeia dentro do jsdom.
  const handleInvalid = (e: React.FormEvent<HTMLFormElement>) => {
    for (const el of Array.from(e.currentTarget.elements)) {
      const field = el as HTMLInputElement;
      if ('validity' in field && !field.validity.valid) {
        field.focus();
        break;
      }
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h3 className="text-xl font-bold text-site-teal-ink">Candidate-se à recolocação</h3>
      <p className="mt-2 text-sm text-gray-600">
        Preencha os dados abaixo e entraremos em contato.
      </p>

      {submitted && (
        <div
          className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
          role="status"
        >
          Formulário enviado com sucesso! Obrigado pelo contato. Responderemos em breve.
        </div>
      )}

      <form onSubmit={handleSubmit} onInvalidCapture={handleInvalid} className="mt-6 space-y-5">
        <SiteField
          id="relocation-name"
          label="Nome"
          required
          value={formData.name}
          onValueChange={set('name')}
          placeholder="Nome*"
          autoComplete="name"
        />
        <SiteField
          id="relocation-email"
          label="E-mail"
          required
          type="email"
          value={formData.email}
          onValueChange={set('email')}
          placeholder="Email*"
          autoComplete="email"
        />
        <SiteField
          id="relocation-phone"
          label="Telefone"
          value={formData.phone}
          onValueChange={set('phone')}
          placeholder="Telefone*"
          autoComplete="tel"
          hint="Informe o número com DDD."
        />
        <SiteField
          id="relocation-current-role"
          label="Cargo atual"
          value={formData.currentRole}
          onValueChange={set('currentRole')}
          placeholder="Cargo atual*"
        />
        <SiteField
          id="relocation-target-area"
          label="Área desejada"
          value={formData.targetArea}
          onValueChange={set('targetArea')}
          placeholder="Área desejada*"
          hint="Ex.: administrativo, comercial ou tecnologia."
        />
        <SiteField
          id="relocation-experience"
          label="Experiência"
          value={formData.experience}
          onValueChange={set('experience')}
          placeholder="Experiência*"
          textarea
          rows={5}
          hint="Anos de atuação e principais atividades."
        />

        {/* F19 — consentimento LGPD obrigatório */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
          <label
            htmlFor="relocation-privacy"
            className="flex items-start gap-3 text-sm text-gray-700"
          >
            <input
              id="relocation-privacy"
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 shrink-0 border-gray-300 text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            />
            <span>
              Li e concordo com a{' '}
              <Link
                to="/politica-de-privacidade"
                className="font-medium text-site-link underline hover:text-site-accent"
              >
                Política de Privacidade
              </Link>{' '}
              e autorizo o tratamento dos meus dados pessoais conforme a LGPD. *
            </span>
          </label>
        </div>

        {error && (
          <div
            role="alert"
            tabIndex={-1}
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
    </div>
  );
}
