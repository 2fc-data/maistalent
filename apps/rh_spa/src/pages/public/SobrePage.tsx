import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';
import bgSobreNos from '@/assets/site/bg-sobre-nos.jpg';
import liriani2 from '@/assets/site/liriani-2.jpeg';
import liriani5 from '@/assets/site/liriani-5.jpeg';
import puzzle from '@/assets/site/puzzle.png';

export function SobrePage() {
  return (
    <div className="font-site">
      <SEO title="Sobre Nós" canonical="/sobre-nos" />

      {/* Page title */}
      <section
        className="relative bg-cover bg-center py-24"
        style={{ backgroundImage: `url(${bgSobreNos})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-[1380px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Sobre Nós</h1>
          <div className="mt-3 text-lg text-white/85">Apresentação</div>
        </div>
      </section>

      {/* Tabuleiro 50/50 */}
      <section className="bg-white">
        {/* Linha 1: Foto à esquerda + Nossa História à direita */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="min-h-[380px] lg:min-h-[520px]">
            <img
              src={liriani2}
              alt="Liriani Guardiano"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex items-center bg-white px-8 py-14 sm:px-14 lg:px-20 lg:py-20">
            <div className="max-w-[520px]">
              <h2 className="site-section-title">Nossa História</h2>
              <div className="mt-6 space-y-5 site-body">
                <p>
                  A consultoria está sediada na cidade de São José do Rio Preto/SP com atendimento
                  aos clientes em todos os portes empresariais, assim como em todo segmento de
                  mercado.
                </p>
                <p>
                  Buscamos sempre construir parcerias através de atuação como RH estratégico,
                  aconselhando e apoiando Parceiro-Cliente nas soluções em Gestão Humana, tendo seu
                  capital intelectual como fonte impulsionadora do negócio.
                </p>
                <p className="font-bold text-[#c9302c]">Mudança de Marca.</p>
                <p>
                  Resolvemos mudar a nossa marca e trazer um slogan que representa tudo aquilo que
                  buscamos aos nossos clientes, “Mais” profissionalismo, “Mais” confiabilidade,
                  “Mais” talentos para o seu negócio, enfim mais talent junto com o seu crescimento.
                  Profissional e pessoal.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Linha 2: Quem Somos à esquerda (cinza) + Nossa Missão / Nossos Valores à direita (escuro) */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center justify-end bg-site-surface px-8 py-16 sm:px-14 lg:px-20 lg:py-24">
            <div className="w-full max-w-[520px]">
              <h2 className="site-section-title">Quem Somos</h2>
              <p className="mt-6 site-body">
                Uma empresa com 18 anos de atuação no mercado de Recursos Humanos, especializado em
                Desenvolvimento Humano Empresarial, com profissionais com base sólida de
                competências técnicas-científicas, assegurando aos parceiros clientes a confiança de
                serem orientados por consultores experientes em seu exercício profissional.
              </p>
              <Link
                to="/servicos"
                className="mt-8 inline-block rounded-[2px] border border-site-accent bg-transparent px-7 py-3.5 text-[13px] font-bold text-site-heading transition-colors hover:bg-site-accent hover:text-[#111111]"
              >
                Nossos Serviços
              </Link>
            </div>
          </div>

          <div className="flex items-center bg-[#1f1f1f] px-8 py-16 text-white sm:px-14 lg:px-20 lg:py-24">
            <div className="max-w-[520px] space-y-10">
              <div className="flex items-start gap-6">
                <img
                  src={puzzle}
                  alt=""
                  aria-hidden="true"
                  className="mt-1 h-12 w-12 shrink-0 object-contain"
                />
                <div>
                  <h2 className="text-lg font-bold text-white">Nossa Missão</h2>
                  <p className="mt-3 text-[15px] leading-[1.75] text-gray-300">
                    Ser referência na área de Gestão Humana Organizacional, posicionando-se como RH
                    estratégico oferecendo soluções diferenciadas de forma a contribuir e consolidar
                    os resultados do negócio de nossos parceiro-cliente.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <img
                  src={puzzle}
                  alt=""
                  aria-hidden="true"
                  className="mt-1 h-12 w-12 shrink-0 object-contain"
                />
                <div>
                  <h2 className="text-lg font-bold text-white">Nossos Valores</h2>
                  <p className="mt-3 text-[15px] leading-[1.75] text-gray-300">
                    Estabelecer uma relação profissional de forma a acolher as necessidades do
                    parceiro-cliente, resguardando sua identidade e sigilo, mantendo uma conduta
                    transparente com veracidade nas informações e preservando a ética profissional.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Linha 3: 2ª foto à esquerda + espaço branco à direita */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="min-h-[380px] lg:min-h-[520px]">
            <img
              src={liriani5}
              alt="Liriani Guardiano"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="hidden bg-white lg:block" aria-hidden="true" />
        </div>
      </section>

      {/* Faixa final centralizada */}
      <section className="bg-white py-20 text-center">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <h2 className="site-section-title">Mais Talent Desenvolvendo e Treinando Pessoas</h2>
          <p className="mt-4 site-body">
            Empresa sediada em São José do Rio Preto, com 18 anos de atuação no mercado de Recursos
            Humanos, especializada em Desenvolvimento Humano Empresarial.
          </p>
          <Link
            to="/contato"
            className="mt-8 inline-block rounded-[2px] border border-site-accent bg-transparent px-7 py-3.5 text-[13px] font-bold text-site-heading transition-colors hover:bg-site-accent hover:text-[#111111]"
          >
            Atendimento ao Cliente
          </Link>
        </div>
      </section>
    </div>
  );
}
