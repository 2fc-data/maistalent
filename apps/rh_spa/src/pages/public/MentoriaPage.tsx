import { site } from '@/data/site';
import { SEO } from '@/components/SEO/SEO';
import type { ContentBlock } from '@/data/site';

function Block({ block }: { block: ContentBlock }) {
  if (block.kind === 'ul') {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-600">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.kind === 'quote') {
    return (
      <blockquote className="mt-4 border-l-4 border-accent pl-4 italic text-gray-600">
        {block.text}
      </blockquote>
    );
  }
  return <p className="mt-4 whitespace-pre-line text-gray-600">{block.text}</p>;
}

export function MentoriaPage() {
  return (
    <div>
      <SEO title="Mentoria de Carreira" canonical="/mentoria-de-carreira" />
      {/* Hero */}
      <section className="relative bg-primary py-20">
        <div className="relative mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl">Mentoria de Carreira</h1>
        </div>
      </section>

      {/* Conteúdo transcrevido do site original */}
      <section className="py-16">
        <div className="mx-auto max-w-[1130px] px-4 sm:px-6 lg:px-8">
          {site.mentoria.sections.map((section) => (
            <div key={section.title} className="mb-10">
              <h2 className="text-xl font-bold text-site-teal-ink">{section.title}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-[1130px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900">{site.mentoria.cta}</h2>
          <a
            href="/contato"
            className="mt-6 inline-block rounded bg-primary px-8 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Entre em contato
          </a>
        </div>
      </section>
    </div>
  );
}
