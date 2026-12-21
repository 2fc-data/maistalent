import { useState } from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';
import { site } from '@/data/site';
import { api, type ApiError } from '@/services/api';
import { SEO } from '@/components/SEO/SEO';

function extractErrorMessage(err: unknown): string {
  const data = (err as ApiError)?.response?.data;
  const message = data?.message;
  if (Array.isArray(message)) return message.join(' ');
  if (typeof message === 'string' && message) return message;
  return 'Não foi possível enviar sua mensagem. Tente novamente.';
}

/* Bios e endereços transcritos do site original (maistalent.com.br/contato/) */
const bios = [
  {
    name: 'Liriani Guardiano',
    paragraphs: [
      'Profissional com sólida formação em Psicologia e Administração de Empresas, com MBA em Recursos Humanos e especialização em Psicanálise, procuro unir técnica, sensibilidade e propósito para ajudar pessoas a se tornarem a melhor versão de si mesmas. Com mais de 15 anos de experiência na área de Recursos Humanos, ao longo da minha trajetória, contribui com empresas de grande e médio porte, Nacionais e Multinacionais. Atualmente, atuo como Consultora de RH, Headhunter e também Mentora de Carreira, onde meu propósito vai além da entrega técnicas.',
      'Venho com uma trajetória marcada pelo cuidado genuíno com o outro, atuando com autoconhecimento, o resgate da autoestima e o equilíbrio emocional, contribuindo para que cada indivíduo descubra e valorize seu potencial único. Minha abordagem é estratégica, humana e personalizada, conectando saberes acadêmicos com práticas que geram transformação real na vida das pessoas.',
    ],
  },
  {
    name: 'Carla Melo',
    paragraphs: [
      'Sou uma profissional com 30 anos de experiência na área administrativa, com sólida atuação em gestão de equipes, desenvolvimento de pessoas e organização de processos com foco humano e estratégico. Minha trajetória inclui liderar operações administrativas completas de compras, contratos, finanças a recursos humanos e facilities; sempre com olhar atento à valorização do capital humano e à cultura organizacional.',
      'Atuei diretamente na gestão de equipes próprias e terceirizadas, promovendo um ambiente de trabalho baseado em respeito, clareza de papéis e desenvolvimento individual. Tenho experiência em análise de perfil comportamental, aplicação de inteligência emocional na liderança e formação de times de alta performance por meio de escuta ativa, empatia e visão sistêmica.',
      'Conduzi projetos de reestruturação administrativa e fui responsável por processos seletivos, treinamento, integração, gestão de clima e performance, além da implantação de melhorias contínuas nos fluxos internos, sempre equilibrando resultado e bem-estar.',
      'Sou graduada em Administração, com MBA em Finanças, e certificações em coaching profissional, gestão de pessoas, modelos de liderança e foco em resultados para gerar valor sustentável para empresas e para as pessoas.',
    ],
  },
];

const offices = [
  ['Antônio José Martins Filho, 300', '2º Andar / Sala 21 – Jd. Maracanã', 'São José do Rio Preto – SP'],
  ['Avenida Sagitário N 138 – Barueri', 'Edifício Alpha Square Mall – Torre London – Sala 218 – São Paulo'],
];

const contactList = [
  { icon: Mail, label: 'contato@maistalent.com.br', href: 'mailto:contato@maistalent.com.br' },
  { icon: Mail, label: 'vagas@maistalent.com.br', href: 'mailto:vagas@maistalent.com.br' },
  { icon: Phone, label: '+55 (17) 99719-7078', href: 'tel:17997197078' },
  { icon: Phone, label: '+55 (11) 9 7318-8870', href: 'tel:+5511973188870' },
  { icon: Instagram, label: '@maistalentconsultoria', href: 'https://www.instagram.com/maistalentconsultoria' },
];

const inputClass =
  'mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary';

export function ContatoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.post('/contact', formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <SEO title="Atendimento" canonical="/contato" />
      {/* Hero — "Atendimento" com parallax (original: 280px top com header fixo) */}
      <section className="relative overflow-hidden py-20 lg:pt-40 lg:pb-[120px]">
        <img
          src={site.backgrounds.consultoriaContato}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-[75px]">
            Atendimento
          </h1>
          <p className="mt-4 text-lg text-[#c4c4c4] sm:text-[25px]">Entre em contato!</p>
        </div>
      </section>

      {/* Conteúdo — fundo #f5f5f5, col-40 (form + bios) · col-20 (Onde Estamos) */}
      <section className="bg-[#f5f5f5] pt-[60px] pb-[100px]">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 h-0.5 w-[270px] border-b-2 border-site-border" />
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Coluna 40 — formulário + bios */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
                  <svg className="mx-auto h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-semibold text-green-800">Mensagem enviada!</h3>
                  <p className="mt-2 text-sm text-green-600">Obrigado pelo contato. Responderemos em breve.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-sm font-semibold text-green-700 hover:underline"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {error}
                    </div>
                  )}
                  <div>
                    <label htmlFor="name" className="sr-only">Nome *</label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Nome*"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">E-mail *</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="Email*"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="sr-only">Assunto *</label>
                    <input
                      id="subject"
                      type="text"
                      required
                      placeholder="Assunto*"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="sr-only">Mensagem *</label>
                    <textarea
                      id="message"
                      required
                      rows={10}
                      placeholder="Mensagem*"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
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
              )}

              {/* Bios laterais (original: ao lado do formulário) */}
              {bios.map((bio) => (
                <div key={bio.name} className="mt-12">
                  <h3 className="text-[26px] font-semibold text-site-heading">{bio.name}</h3>
                  <div className="mt-3 mb-5 h-0.5 w-[270px] border-b-2 border-site-border" />
                  {bio.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-[15px] leading-[1.7] text-site-body">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Coluna 20 — Onde Estamos */}
            <div>
              <h3 className="text-[23px] font-semibold text-site-heading">Onde Estamos</h3>
              <div className="mt-3 mb-6 h-0.5 w-[135px] border-b-2 border-site-border" />
              {offices.map((lines) => (
                <p key={lines[0]} className="mt-5 text-base leading-[1.7] text-site-body">
                  <strong className="font-semibold text-site-heading">{lines[0]}</strong>
                  <br />
                  {lines[1]}
                  <br />
                  {lines[2]}
                </p>
              ))}
              <ul className="mt-8">
                {contactList.map(({ icon: Icon, label, href }) => (
                  <li key={label} className="border-b border-site-border py-3">
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 text-base text-site-body transition-colors hover:text-site-accent"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-site-accent" aria-hidden="true" />
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
