import Image from 'next/image';
import { ArrowUpRight, Package } from 'lucide-react';
import { getFeaturedItems, linkTreeSections } from '@/lib/linkTree';

export function FeaturedItems() {
  const featured = getFeaturedItems(linkTreeSections);

  if (featured.length === 0) return null;

  return (
    <section
      id="destacados"
      aria-labelledby="destacados-title"
      className="pb-10 sm:pb-14"
    >
      <h2
        id="destacados-title"
        className="mb-2.5 text-2xl font-semibold tracking-tight text-teal-50 sm:mb-4 sm:text-3xl"
      >
        Destacados
      </h2>
      <ul
        role="list"
        className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-4"
      >
        {featured.map(({ key, category, item }) => {
          const description = item.featuredDescription ?? item.description;

          return (
            <li
              key={key}
              className="min-w-0 sm:col-span-2 sm:only:col-span-full sm:[&:last-child:nth-child(odd):not(:only-child)]:col-start-2"
            >
              <a
                href={item.href}
                className="flex h-full items-center gap-2 rounded-xl border border-teal-300/45 bg-[#132d36] bg-[radial-gradient(ellipse_at_top_left,rgba(45,212,191,0.22),transparent_72%)] p-2.5 motion-safe:transition-colors hover:border-teal-200/70 hover:bg-[#173941] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300 sm:gap-3 sm:p-3"
              >
                <span
                  className={`relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-950/50 text-teal-300 ${item.image ? 'aspect-square w-[clamp(4rem,25%,8rem)]' : 'size-12'}`}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 25vw, 128px"
                      className={
                        item.id === 'trillo-budget'
                          ? 'object-cover object-right'
                          : 'object-cover'
                      }
                    />
                  ) : (
                    <Package aria-hidden="true" className="size-5" />
                  )}
                </span>
                <div className="flex h-full min-w-0 flex-1 flex-col">
                  <h3 className="break-words text-base font-semibold leading-tight tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 break-words text-xs leading-snug text-teal-100 sm:text-sm">
                    {'price' in item && item.price ? item.price : category}
                  </p>
                  {description && (
                    <p className="mt-0.5 line-clamp-2 break-words text-xs leading-snug text-slate-300">
                      {description}
                    </p>
                  )}
                  <span className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-xs font-semibold text-teal-200 sm:text-sm">
                    {item.actionLabel}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 sm:size-4"
                    />
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
      <hr
        aria-hidden="true"
        className="mx-auto mt-10 w-14 border-0 border-t border-teal-300/40 sm:mt-14"
      />
    </section>
  );
}
