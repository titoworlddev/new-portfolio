import Image from 'next/image';
import { ArrowUpRight, Handshake, Package, Star } from 'lucide-react';
import type { DigitalProduct, ProductSection } from '@/lib/linkTree';
import { cn } from '@/lib/utils';

const actionStyle =
  'inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300 sm:w-auto';

function DigitalProductCard({ product }: { product: DigitalProduct }) {
  return (
    <article className="h-full overflow-hidden rounded-xl border border-white/10 bg-slate-900/65 sm:rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 sm:gap-4 sm:p-6">
        <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-5">
          <div className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-teal-400/10 text-teal-200 sm:size-28 sm:rounded-xl">
            {product.image ? (
              <Image
                src={product.image}
                alt=""
                fill
                sizes="(max-width: 639px) 56px, 112px"
                className="object-cover"
              />
            ) : (
              <Package aria-hidden="true" className="size-6" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="flex items-start gap-1.5 text-lg font-semibold leading-tight tracking-tight text-white sm:text-2xl">
              <span className="min-w-0 break-words">{product.title}</span>
              {product.featured && (
                <Star aria-hidden="true" className="mt-1 size-3.5 shrink-0 fill-teal-300/25 text-teal-300 sm:mt-1.5" />
              )}
            </h3>
            {product.description && (
              <p className="mt-0.5 max-w-lg break-words text-sm leading-snug text-slate-300 sm:mt-1 sm:leading-relaxed">
                {product.description}
              </p>
            )}
            {product.price && (
              <p className="mt-1.5 text-sm font-semibold text-teal-100 sm:mt-3 sm:text-base">{product.price}</p>
            )}
          </div>
        </div>
        <a
          href={product.href}
          aria-label={`${product.actionLabel} ${product.title}`}
          className={cn(actionStyle, 'border border-white/10 bg-slate-800 text-slate-50 hover:bg-slate-700')}
        >
          {product.actionLabel}
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </a>
      </div>

      {product.affiliate && (
        <footer className="flex items-center justify-between gap-2.5 border-t border-white/10 bg-slate-950/20 px-3 py-2 sm:flex-wrap sm:gap-3 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Handshake aria-hidden="true" className="size-4 shrink-0 text-teal-300 sm:size-5" />
            <div className="min-w-0">
              <p className="sr-only font-medium text-teal-50 sm:not-sr-only">Programa de afiliados</p>
              {product.affiliate.commission && (
                <p className="break-words text-xs text-slate-300 sm:mt-0.5 sm:text-sm">
                  {product.affiliate.commission}
                </p>
              )}
            </div>
          </div>
          <a
            href={product.affiliate.href}
            aria-label={`Hazte afiliado de ${product.title}`}
            className={cn(
              actionStyle,
              'w-auto border border-teal-300/35 px-2.5 text-xs text-teal-100 hover:bg-teal-400/10 sm:px-4 sm:text-sm'
            )}
          >
            Hazte afiliado
            <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 sm:size-4" />
          </a>
        </footer>
      )}
    </article>
  );
}

export function DigitalProducts({ section }: { section: ProductSection }) {
  const headingId = `${section.id}-title`;
  return (
    <section id={section.id} aria-labelledby={headingId}>
      <h2 id={headingId} className="mb-2.5 text-2xl font-semibold tracking-tight text-teal-50 sm:mb-5 sm:text-4xl">
        {section.title}
      </h2>
      <ul role="list" className="grid gap-2 sm:grid-cols-2 sm:gap-5">
        {section.items.map(product => (
          <li key={product.id} className="min-w-0 only:col-span-full">
            <DigitalProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
