import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';

export function SobrePage() {
  return (
    <div>
      <SEO title="Sobre Nós" canonical="/sobre" />
      {/* Hero */}
      <section className="relative bg-primary py-20">
        <div className="absolute inset-0">
          <img src={site.backgrounds.sobreNos} alt="" className="h-full w-full object-cover opacity-20" />
        </div>
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">{site.about.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{site.about.subtitle}</p>
        </div>
      </section>

      {/* Missão, Visão, Valores */}
      <section className="py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <h2 className="text-xl font-bold text-primary">Missão</h2>
              <p className="mt-3 text-gray-600">{site.about.mission}</p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-primary">Visão</h2>
              <p className="mt-3 text-gray-600">{site.about.vision}</p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-primary">Valores</h2>
              <ul className="mt-3 space-y-2">
                {site.about.values.map((v) => (
                  <li key={v} className="flex items-center gap-2 text-gray-600">
                    <svg className="h-4 w-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-gray-900">Nossa Trajetória</h2>
          <div className="mt-12 space-y-8">
            {site.about.history.map((item) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {item.year}
                </div>
                <p className="pt-3 text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
