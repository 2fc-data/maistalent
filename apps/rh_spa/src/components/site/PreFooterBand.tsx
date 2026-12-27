import { Link } from 'react-router-dom';

/**
 * Faixa pre-footer do alvo: "Mais Talent Desenvolvendo e Treinando Pessoas".
 * Presente nas páginas Sobre e Serviços (não aparece na Home do alvo).
 */
export function PreFooterBand() {
  return (
    <div className="bg-site-soft py-14">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h3 className="site-band-title">
            Mais Talent Desenvolvendo e Treinando Pessoas
          </h3>
          <p className="mt-3 max-w-xl site-body">
            Empresa sediada em São José do Rio Preto, com 18 anos de atuação no mercado de Recursos
            Humanos, especializada em Desenvolvimento Humano Empresarial.
          </p>
        </div>
        <Link to="/contato" className="site-btn-dark">
          Atendimento ao Cliente
        </Link>
      </div>
    </div>
  );
}
