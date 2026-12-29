import { Link } from 'react-router-dom';
import { site } from '@/data/site';
import logoFooter from '@/assets/site/logo-footer.png';

const assLinks = [
  { label: 'Home', to: '/' },
  { label: 'Sobre Nós', to: '/sobre-nos' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Coaching', to: '/servicos/coaching-executivo-e-life' },
  { label: 'Artigos', to: '/artigos' },
  { label: 'Perguntas Frequentes', to: '/faq' },
  { label: 'Política de Privacidade', to: '/politica-de-privacidade' },
  { label: 'Contato', to: '/contato' },
  { label: 'Área do Cliente', to: '/login' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-site-footer text-gray-300">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo + descrição */}
          <div>
            <img src={logoFooter} alt={site.name} className="mb-3 h-12 w-auto" />
            <p className="text-justify font-site text-base leading-relaxed text-gray-300">
              Empresa sediada em São José do Rio Preto, com 18 anos de atuação no mercado de
              Recursos Humanos, especializada em Desenvolvimento Humano Empresarial.
            </p>
          </div>

          {/* Área do Cliente (preenche a coluna que era vazia) */}
          <div>
            <h3 className="mb-4 text-base font-semibold uppercase tracking-wider text-white">
              Área do Cliente
            </h3>
            <p className="mb-4 text-base leading-relaxed text-gray-300">
              Acesse o painel para acompanhar projetos, vagas e propostas.
            </p>
            <Link
              to="/login"
              className="inline-block rounded bg-primary px-5 py-2.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Entrar
            </Link>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="mb-4 text-base font-semibold uppercase tracking-wider text-white">
              Navegação
            </h3>
            <ul className="space-y-2.5">
              {assLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-base text-gray-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atendimento */}
          <div>
            <h3 className="mb-4 text-base font-semibold uppercase tracking-wider text-white">
              Atendimento
            </h3>
            <ul className="space-y-3 text-base text-gray-300">
              <li className="flex items-start gap-2">
                <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-icon-gold" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span>+55 {site.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-icon-gold" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <span>+55 {site.phoneSp}</span>
              </li>
              <li className="flex items-start gap-2">
                <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-icon-gold" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <a href={`mailto:${site.email}`} className="hover:text-white transition-colors">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1380px] px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-300">
            © {currentYear} Mais Talent. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
