import { SEO } from '@/components/SEO/SEO';
import { site } from '@/data/site';

/**
 * Política de Privacidade (LGPD — Lei 13.709/2018).
 * F19: destino do link de consentimento dos formulários públicos.
 */
export function PrivacidadePage() {
  return (
    <div>
      <SEO
        title="Política de Privacidade"
        description="Como a Mais Talent coleta, usa e protege seus dados pessoais conforme a LGPD."
        canonical="/politica-de-privacidade"
      />

      {/* Hero */}
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl">
            Política de Privacidade
          </h1>
        </div>
      </section>

      <section className="bg-site-surface py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-8 text-[15px] leading-[1.7] text-pretty text-site-body">
            <p>
              A Mais Talent Consultoria ({site.name}), CNPJ {site.cnpj}, respeita sua privacidade e
              trata dados pessoais de acordo com a Lei Geral de Proteção de Dados (Lei nº
              13.709/2018 — LGPD).
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-site-heading">
                Quais dados coletamos
              </h2>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>Nome, e-mail e telefone informados nos formulários de contato e recolocação;</li>
                <li>Cargo atual, área desejada e experiência profissional (formulário de recolocação);</li>
                <li>Dados de acesso da área do cliente (e-mail e senha), armazenados de forma segura.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-site-heading">Para que usamos</h2>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>Responder às suas solicitações de contato e propostas de serviço;</li>
                <li>Analizar seu perfil para oportunidades de recolocação profissional;</li>
                <li>Comunicar novidades de serviços, quando você autorizar.</li>
              </ul>
              <p className="mt-3">
                Base legal: consentimento do titular (art. 7º, I) e execução de contrato ou de
                procedimentos preliminares (art. 7º, V).
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-site-heading">Compartilhamento</h2>
              <p className="mt-3">
                Seus dados não são vendidos. Podem ser compartilhados apenas com clientes da Mais
                Talent quando houver oportunidade de vaga compatível com o seu perfil, ou com
                prestadores de serviço essenciais (hospedagem e e-mail), sob obrigação de
                confidencialidade.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-site-heading">Seus direitos</h2>
              <p className="mt-3">
                Você pode solicitar a confirmação de tratamento, acesso, correção, portabilidade,
                anonimização ou eliminação dos dados, e a revogação do consentimento, a qualquer
                momento, pelos canais abaixo. A resposta ocorrerá nos prazos da LGPD.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-site-heading">Contato do encarregado</h2>
              <p className="mt-3">
                Dúvidas sobre esta política ou sobre seus dados:{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium text-site-link underline hover:text-site-accent"
                >
                  {site.email}
                </a>{' '}
                — telefone {site.phone}.
              </p>
            </div>

            <p className="text-sm text-site-link">
              Última atualização: dezembro de 2026.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
