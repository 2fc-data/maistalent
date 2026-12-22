import { useState } from 'react';
import { api, type ApiError } from '@/services/api';

function extractErrorMessage(err: unknown): string {
  const data = (err as ApiError)?.response?.data;
  const message = data?.message;
  if (Array.isArray(message)) return message.join(' ');
  if (typeof message === 'string' && message) return message;
  return 'Não foi possível enviar sua mensagem. Tente novamente.';
}

const inputClass =
  'mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary';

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
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.post('/contact/relocation', formData);
      setSubmitted(true);
      setFormData(initialFormData);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h3 className="text-xl font-bold text-primary">Candidate-se à recolocação</h3>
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

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}
        <div>
          <label htmlFor="relocation-name" className="sr-only">Nome *</label>
          <input
            id="relocation-name"
            type="text"
            required
            placeholder="Nome*"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="relocation-email" className="sr-only">E-mail *</label>
          <input
            id="relocation-email"
            type="email"
            required
            placeholder="Email*"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="relocation-phone" className="sr-only">Telefone</label>
          <input
            id="relocation-phone"
            type="tel"
            placeholder="Telefone*"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="relocation-current-role" className="sr-only">Cargo atual</label>
          <input
            id="relocation-current-role"
            type="text"
            placeholder="Cargo atual*"
            value={formData.currentRole}
            onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="relocation-target-area" className="sr-only">Área desejada</label>
          <input
            id="relocation-target-area"
            type="text"
            placeholder="Área desejada*"
            value={formData.targetArea}
            onChange={(e) => setFormData({ ...formData, targetArea: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="relocation-experience" className="sr-only">Experiência</label>
          <textarea
            id="relocation-experience"
            rows={5}
            placeholder="Experiência*"
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white shadow-sm transition-all hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
    </div>
  );
}
