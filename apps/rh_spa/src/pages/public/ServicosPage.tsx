import { Link } from 'react-router-dom';
import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';

export function ServicosPage() {
  return (
    <div>
      <SEO title="Serviços" canonical="/servicos" />
      {/* Hero */}
      <section className="relative bg-primary py-20">
        <div className="absolute inset-0">
          <img src={site.backgrounds.servicos} alt="" className="h-full w-full object-cover opacity-20" />
        </div>
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Nossos Serviços</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Soluções completas e personalizadas em gestão de pessoas para cada fase da sua organização.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {site.services.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
              >
                <div className="md:w-1/2">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center md:w-1/2">
                  <h2 className="text-2xl font-bold text-gray-900">{service.title}</h2>
                  <p className="mt-4 text-gray-600">{service.description}</p>
                  <ul className="mt-6 space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="h-4 w-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/servicos/${service.slug}`}
                    className="mt-6 inline-flex items-center text-sm font-semibold text-primary hover:underline"
                  >
                    Saiba mais
                    <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
