import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { SEO } from '@/components/SEO/SEO';
import { site } from '@/data/site';

/**
 * Perguntas Frequentes — F44 (Help and Documentation: "Zero FAQ, zero ajuda
 * contextual em nav, rodapé e formulários").
 *
 * Delta deliberado do clone: o site alvo não possui /faq. A página reúne as
 * dúvidas que antes só seriam resolvidas pelo telefone ou pelo formulário,
 * e é acessível pelo rodapé. Sem JS: usa <details>/<summary> nativos.
 */
const faqs = [
  {
    q: 'Quais serviços a Mais Talent oferece?',
    a: 'Atuamos em Recrutamento e Seleção, Treinamento e Desenvolvimento, Consultoria de RH, Assessments, Diagnóstico Organizacional, Coaching Executivo e Life, Mentoria de Carreira e Employer Branding. A lista completa está na página de Serviços.',
    link: { label: 'Ver todos os serviços', to: '/servicos' },
  },
  {
    q: 'Como faço para contratar um serviço?',
    a: 'Fale conosco pelo formulário de contato ou por telefone. Agendamos uma conversa inicial para entender o desafio da sua empresa e propormos a solução adequada.',
    link: { label: 'Ir para a página de Contato', to: '/contato' },
  },
  {
    q: 'Como funciona o processo de recolocação profissional?',
    a: 'O candidato se cadastra, faz uma entrevista de diagnóstico e passa por etapas de qualificação, preparação de currículo e indicação a vagas compatíveis. O processo segue até o fechamento da contratação.',
    link: { label: 'Conhecer o passo a passo', to: '/em-busca-de-recolocacao' },
  },
  {
    q: 'O que é a Mentoria de Carreira?',
    a: 'É um acompanhamento individual com uma mentora experiente para clareza de carreira, posicionamento profissional e decisões de transição. Funciona online, com encontros periódicos.',
    link: { label: 'Saiba mais sobre mentoria', to: '/mentoria-de-carreira' },
  },
  {
    q: 'Em quanto tempo recebo retorno sobre o meu contato?',
    a: 'Respondemos mensagens em até 1 dia útil. Se preferir, ligue para um dos telefones listados no rodapé desta página.',
  },
  {
    q: 'Como vocês tratam meus dados pessoais?',
    a: 'Seus dados são tratados conforme a LGPD (Lei nº 13.709/2018). Você pode consultar como coletamos, usamos e protegemos suas informações na Política de Privacidade.',
    link: { label: 'Ler a Política de Privacidade', to: '/politica-de-privacidade' },
  },
  {
    q: 'A Mais Talent atende fora de São José do Rio Preto?',
    a: 'Sim. Além do escritório em São José do Rio Preto, temos endereço em Barueri/SP e atendemos empresas e candidatos em todo o Brasil, presencial e remotamente.',
    link: { label: 'Ver endereços', to: '/contato' },
  },
];

export function FaqPage() {
  return (
    <div>
      <SEO
        title="Perguntas Frequentes"
        description={`Dúvidas frequentes sobre os serviços da ${site.name}: recrutamento, recolocação, mentoria, contratação e tratamento de dados.`}
        canonical="/faq"
      />

      {/* Hero — mesmo padrão da Política de Privacidade */}
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl">
            Perguntas Frequentes
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground">
            Não encontrou o que procurava? Fale conosco — respondemos em até 1 dia útil.
          </p>
        </div>
      </section>

      <section className="bg-site-surface py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-site-border py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-site-heading [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-site-accent transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-[15px] leading-[1.7] text-site-body">{faq.a}</p>
                {faq.link && (
                  <Link
                    to={faq.link.to}
                    className="mt-2 inline-block text-sm font-medium text-site-link underline hover:text-site-accent"
                  >
                    {faq.link.label}
                  </Link>
                )}
              </details>
            ))}

            <p className="mt-8 text-[15px] leading-[1.7] text-site-body">
              Sua dúvida não está aqui?{' '}
              <Link
                to="/contato"
                className="font-medium text-site-link underline hover:text-site-accent"
              >
                Envie sua mensagem
              </Link>{' '}
              ou ligue para +55 {site.phone}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
