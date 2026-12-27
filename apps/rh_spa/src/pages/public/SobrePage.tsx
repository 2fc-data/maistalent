import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';
import { PreFooterBand } from '@/components/site/PreFooterBand';
import bgSobreNos from '@/assets/site/bg-sobre-nos.jpg';
import liriani2 from '@/assets/site/liriani-2.jpeg';
import liriani5 from '@/assets/site/liriani-5.jpeg';

export function SobrePage() {
  return (
    <div>
      <SEO title="Sobre Nós" canonical="/sobre" />

      {/* Page title */}
      <section
        className="relative bg-cover bg-center py-24"
        style={{ backgroundImage: `url(${bgSobreNos})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-[1130px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Sobre Nós</h1>
          <div className="mt-3 text-lg text-white/85">Apresentação</div>
        </div>
      </section>

      <div className="mx-auto max-w-[1130px] px-4 py-16 sm:px-6 lg:px-8">
        {/* Nossa História */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900">Nossa História</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-gray-700">
            <p>
              A consultoria está sediada na cidade de São José do Rio Preto/SP com atendimento aos
              clientes em todos os portes empresariais, assim como em todo segmento de mercado.
              Buscamos sempre construir parcerias através de atuação como RH estratégico,
              aconselhando e apoiando Parceiro-Cliente nas soluções em Gestão Humana, tendo seu
              capital intelectual como fonte impulsionadora do negócio.
            </p>
            <p>
              <strong className="font-semibold">Mudança de Marca.</strong> Resolvemos mudar a nossa
              marca e trazer um slogan que representa tudo aquilo que buscamos aos nossos clientes,
              “Mais” profissionalismo, “Mais” confiabilidade, “Mais” talentos para o seu negócio,
              enfim mais talent junto com o seu crescimento. Profissional e pessoal.
            </p>
          </div>
        </section>

        {/* Quem Somos */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900">Quem Somos</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            Uma empresa com 18 anos de atuação no mercado de Recursos Humanos, especializado em
            Desenvolvimento Humano Empresarial, com profissionais com base sólida de competências
            técnicas-cientificas, assegurando aos parceiros clientes a confiança de serem orientados
            por consultores experientes em seu exercício profissional.
          </p>
          <Link
            to="/servicos"
            className="mt-6 inline-block bg-site-heading px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-black/20"
          >
            Nossos Serviços
          </Link>
        </section>

        {/* Nossa Missão */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900">Nossa Missão</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            Ser referência na área de Gestão Humana Organizacional, posicionando-se como RH
            estratégico oferecendo soluções diferenciadas de forma a contribuir e consolidar os
            resultados do negócio de nossos parceiro-cliente.
          </p>
        </section>

        {/* Nossos Valores */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900">Nossos Valores</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            Estabelecer uma relação profissional de forma a acolher as necessidades do
            parceiro-cliente, resguardando sua identidade e sigilo, mantendo uma conduta transparente
            com veracidade nas informações e preservando a ética profissional.
          </p>
        </section>

        {/* Liriani Guardiano */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900">Liriani Guardiano</h2>
          <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4 text-base leading-relaxed text-gray-700">
              <p>
                Sou fundadora da empresa MAIS TALENT CONSULTORIA, atuo na área de Recursos Humanos há
                18 anos. Formada em Psicologia e Administração de Empresas, com Pós-Graduação em
                Recursos Humanos, Especialização em Psicanálise.
              </p>
              <p>
                Atualmente sou mentora de carreira tendo como missão de vida, ajudar pessoas a se
                encontrarem na carreira e se recolocarem, de maneira rápida e assertiva e que esteja
                de encontro com seus talentos.
              </p>
              <p>
                Realizo também atividades na função consultiva dentro da área RH, tendo como filosofia
                de gestão, a humanização dos processos e a busca por resultado como consequências,
                acreditando no desenvolvimento humano como fonte principal para alavancar os negócios.
                Ministro Workshops e Palestras personalizadas de acordo com necessidade do negócio.
              </p>
            </div>
            <div className="space-y-4">
              <img src={liriani2} alt="Liriani Guardiano" className="h-auto w-full" />
              <img src={liriani5} alt="Liriani Guardiano" className="h-auto w-full" />
            </div>
          </div>
        </section>
      </div>

      <PreFooterBand />
    </div>
  );
}
