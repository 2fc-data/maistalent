import { useParams, Link } from 'react-router-dom';
import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';

export function ServicoDetalhePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = site.services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <SEO title="Serviço não encontrado" robots="noindex" />
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Serviço não encontrado</h1>
          <Link to="/servicos" className="mt-4 inline-block text-primary hover:underline">
            Ver todos os serviços
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SEO
        title={service.title}
        description={service.description}
        canonical={`/servicos/${service.slug}`}
      />
      {/* Hero */}
      <section className="relative bg-primary py-20">
        <div className="absolute inset-0">
          <img src={service.image} alt="" className="h-full w-full object-cover opacity-20" />
        </div>
        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <nav className="mb-4 text-sm text-primary-foreground">
            <Link to="/" className="hover:text-primary-foreground">Início</Link>
            <span className="mx-2">/</span>
            <Link to="/servicos" className="hover:text-primary-foreground">Serviços</Link>
            <span className="mx-2">/</span>
            <span className="text-primary-foreground">{service.shortTitle}</span>
          </nav>
          <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl">{service.title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Sobre este serviço</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">{service.description}</p>
              <h3 className="mt-8 text-lg font-semibold text-gray-900">O que inclui:</h3>
              <ul className="mt-4 space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-gray-600">
                    <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contato"
                className="mt-8 inline-flex items-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
              >
                Solicitar Proposta
              </Link>
            </div>
            <div className="overflow-hidden rounded-xl">
              <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">Outros Serviços</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {site.services
              .filter((s) => s.id !== service.id)
              .slice(0, 3)
              .map((s) => (
                <Link
                  key={s.id}
                  to={`/servicos/${s.slug}`}
                  className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md"
                >
                  <div className="aspect-video overflow-hidden">
                    <img src={s.image} alt={s.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-2xl font-semibold text-gray-900 group-hover:text-primary">{s.shortTitle}</h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
