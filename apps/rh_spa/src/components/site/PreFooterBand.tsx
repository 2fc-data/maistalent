import { Link } from 'react-router-dom';

/**
 * Faixa pre-footer do alvo: "Mais Talent Desenvolvendo e Treinando Pessoas".
 * Presente nas páginas Sobre e Serviços (não aparece na Home do alvo).
 */
export function PreFooterBand() {
  return (
    <div className="bg-site-soft py-14">
      <div className="mx-auto flex max-w-[1130px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h3 className="text-xl font-light leading-snug text-gray-900 sm:text-2xl">
            Mais Talent Desenvolvendo e Treinando Pessoas
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-600">
            Empresa sediada em São José do Rio Preto, com 18 anos de atuação no mercado de Recursos
            Humanos, especializada em Desenvolvimento Humano Empresarial.
          </p>
        </div>
        <Link
          to="/contato"
          className="inline-block shrink-0 bg-site-heading px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-black/20"
        >
          Atendimento ao Cliente
        </Link>
      </div>
    </div>
  );
}
