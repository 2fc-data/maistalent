import { SEO } from '@/components/SEO/SEO';

/* O alvo (maistalent.com.br/contratamos-talentos/) tem apenas <h1> —
   delta mínimo: título + CTA para /contato (decisão de fidelidade). */
export function ContratamosTalentosPage() {
  return (
    <div>
      <SEO title="Contratamos Talentos" canonical="/para-clientes/contratamos-talentos" />
      <section className="relative overflow-hidden bg-primary py-20 lg:pt-40 lg:pb-[120px]">
        <div className="relative mx-auto max-w-[1130px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl">Contratamos Talentos</h1>
          <a
            href="/contato"
            className="mt-8 inline-block rounded bg-white px-8 py-3 font-semibold text-primary transition hover:bg-white/90"
          >
            Fale Conosco
          </a>
        </div>
      </section>
    </div>
  );
}
