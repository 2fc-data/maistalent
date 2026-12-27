import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';
import bgServicos from '@/assets/site/bg-servicos-1.jpg';
import imgGestao from '@/assets/site/gestao-carreira-sucessao.jpg';
import imgHeadhunter from '@/assets/site/img1.jpg';
import imgDiagnostico from '@/assets/site/diagnostico-organizacional-800x420.jpg';
import imgRecolocacao from '@/assets/site/recolocacao-mercado-trabalho.jpg';
import imgMentoria from '@/assets/site/coaching-executivo.jpg';
import imgCurso from '@/assets/site/img53.jpg';
import imgTreinamento from '@/assets/site/treinamento-desenvolvimento-800x420.jpg';
import imgVocacional from '@/assets/site/img3.jpg';

/** Grid "Todos os nossos serviços" do alvo (8 itens, ordem do alvo). */
const servicos = [
  { title: 'Gestão de Carreira e Sucessão', image: imgGestao, to: '/servicos/gestao-de-carreira-e-sucessao' },
  { title: 'Headhunter', image: imgHeadhunter, to: '/servicos/recrutamento-e-selecao' },
  { title: 'Diagnóstico Organizacional / Pesquisa de Clima', image: imgDiagnostico, to: '/servicos/diagnostico-organizacional-pesquisa-de-clima' },
  { title: 'Recolocação no mercado de trabalho', image: imgRecolocacao, to: '/servicos/recolocacao-no-mercado-de-trabalho' },
  { title: 'Mentoria de Carreira', image: imgMentoria, to: '/mentoria-de-carreira' },
  { title: 'Curso Preparatório', image: imgCurso, to: '/contato' },
  { title: 'Treinamento e Desenvolvimento', image: imgTreinamento, to: '/servicos/treinamento-e-desenvolvimento' },
  { title: 'Teste Vocacional', image: imgVocacional, to: '/servicos/teste-vocacional' },
];

export function ServicosPage() {
  return (
    <div>
      <SEO title="Serviços" canonical="/servicos" />

      {/* Page title */}
      <section
        className="relative bg-cover bg-center py-24"
        style={{ backgroundImage: `url(${bgServicos})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto max-w-[1130px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Serviços</h1>
          <div className="mt-3 text-lg text-white/85">O que fazemos</div>
        </div>
      </section>

      {/* Intro band */}
      <div className="bg-site-soft py-12">
        <div className="mx-auto max-w-[1130px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-xl font-light leading-snug text-gray-900 sm:text-2xl">
            Mais Talent Desenvolvendo e Treinando Pessoas
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-600">
            18 anos de atuação no mercado de Recursos Humanos , especializada em Desenvolvimento
            Humano Empresarial, profissionais com base sólida de competências técnicas-cientificas,
            assegurando aos parceiros clientes a confiança de serem orientados por consultores
            experientes em seu exercício profissional.
          </p>
        </div>
      </div>

      {/* Observação + índice de sucesso */}
      <section className="py-14">
        <div className="mx-auto max-w-[1130px] px-4 text-center sm:px-6 lg:px-8">
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-700">
            Observação: Como DIFERENCIAL em nosso processo, realizamos o “Coaching de Acompanhamento e
            Adaptabilidade” do profissional à CIA (custo zero), dentro do período de experiência.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-gray-700">
            A eficiência de nossos métodos têm garantido índices de sucesso com média de 98% nos
            processos realizado.
          </p>
        </div>
      </section>

      {/* Grid de serviços */}
      <section className="pb-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-gray-900">
            Todos os nossos serviços
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.map((servico) => (
              <Link key={servico.title} to={servico.to} className="group text-center">
                <div className="mx-auto aspect-[800/420] overflow-hidden">
                  <img
                    src={servico.image}
                    alt={servico.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 text-base font-medium text-gray-900 text-balance group-hover:text-primary">
                  {servico.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-site-soft py-14">
        <div className="mx-auto flex max-w-[1130px] flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <h2 className="text-xl font-light leading-snug text-gray-900 sm:text-2xl">
            Entre em contato. Teremos o maior prazer em atende-lo!
          </h2>
          <Link
            to="/contato"
            className="inline-block shrink-0 bg-site-heading px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-black/20"
          >
            Atendimento
          </Link>
        </div>
      </section>
    </div>
  );
}
