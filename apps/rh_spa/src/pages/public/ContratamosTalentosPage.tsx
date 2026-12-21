import { SEO } from '@/components/SEO/SEO';

/* Página provisória — título + CTA mínimo (alvo tem <h1> vazio); conteúdo na Task 10 */
export function ContratamosTalentosPage() {
  return (
    <div>
      <SEO title="Contratamos Talentos" canonical="/para-clientes/contratamos-talentos" />
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Contratamos Talentos</h1>
        </div>
      </section>
    </div>
  );
}
