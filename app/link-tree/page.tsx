import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Music2,
  Package,
  Play,
  Star,
  type LucideIcon
} from 'lucide-react';
import {
  linkTreeSections,
  profileLinks,
  type CatalogItem,
  type CatalogSection
} from '@/lib/linkTree';
import { personalData } from '@/lib/personal-data';
import { cn } from '@/lib/utils';
import { DigitalProducts } from './digital-products';
import { FeaturedItems } from './featured-items';

const focusStyle =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300';

const profileIcons: Partial<
  Record<(typeof profileLinks)[number]['id'], LucideIcon>
> = {
  linkedin: Linkedin,
  github: Github,
  tiktok: Music2,
  instagram: Instagram,
  email: Mail
};

function CatalogCard({ item }: { item: CatalogItem }) {
  const ActionIcon = item.actionIcon === 'play' ? Play : ArrowUpRight;

  return (
    <a
      href={item.href}
      className={cn(
        'group block h-full overflow-hidden rounded-xl border border-white/10 bg-slate-900/65 motion-safe:transition-colors hover:border-teal-300/50 sm:rounded-2xl',
        focusStyle
      )}
    >
      <article className="flex h-full items-start gap-3 p-2.5 sm:flex-col sm:items-stretch sm:gap-0 sm:p-0">
        {item.image && (
          <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-slate-950/45 sm:aspect-[2.25/1] sm:h-auto sm:w-full sm:rounded-none sm:border-b sm:border-white/10">
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(max-width: 639px) 56px, (max-width: 1152px) 50vw, 540px"
              className={cn(
                'object-cover sm:object-contain sm:p-4',
                item.id === 'trillo-budget' && 'object-right sm:object-center'
              )}
            />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col sm:p-6">
          {!item.image && (
            <span className="mb-1.5 grid size-8 place-items-center rounded-lg bg-teal-400/10 text-teal-200 sm:mb-4 sm:size-10">
              <Package aria-hidden="true" className="size-5" />
            </span>
          )}
          <h3 className="flex items-start gap-1.5 text-base font-semibold tracking-tight text-white sm:text-2xl">
            <span className="min-w-0 break-words">{item.title}</span>
            {item.featured && (
              <Star
                aria-hidden="true"
                className="mt-1 size-3.5 shrink-0 fill-teal-300/25 text-teal-300 sm:mt-1.5"
              />
            )}
          </h3>
          {item.description && (
            <p className="mt-0.5 break-words text-sm leading-snug text-slate-300 sm:mt-2 sm:leading-relaxed">
              {item.description}
            </p>
          )}
          <span className="mt-1.5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-teal-200 motion-safe:transition-colors group-hover:text-white sm:mt-auto sm:gap-2 sm:pt-4 sm:text-sm">
            {item.actionLabel}
            <ActionIcon
              aria-hidden="true"
              className="size-3.5 shrink-0 sm:size-4"
            />
          </span>
        </div>
      </article>
    </a>
  );
}

function ShowcaseSection({ section }: { section: CatalogSection }) {
  return (
    <section id={section.id}>
      <h2 className="mb-2.5 text-2xl font-semibold tracking-tight text-teal-50 sm:mb-5 sm:text-4xl">
        {section.title}
      </h2>
      <ul role="list" className="grid gap-2 sm:grid-cols-2 sm:gap-5">
        {section.items.map(item => (
          <li key={item.id} className="min-w-0">
            <CatalogCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServicesSection({ section }: { section: CatalogSection }) {
  return (
    <section
      id={section.id}
      className="rounded-xl border border-teal-300/20 bg-teal-950/55 p-3 sm:rounded-2xl sm:px-7 sm:py-5"
    >
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-teal-50 sm:gap-3 sm:text-2xl">
        <Briefcase
          aria-hidden="true"
          className="size-5 shrink-0 text-teal-300"
        />
        {section.title}
      </h2>
      <ul role="list" className="mt-2 divide-y divide-white/10">
        {section.items.map(item => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-1.5 sm:gap-y-3 sm:py-2"
          >
            <div>
              <p className="flex items-start gap-1.5 text-sm text-slate-200 sm:text-base">
                <span className="min-w-0 break-words">{item.title}</span>
                {item.featured && (
                  <Star
                    aria-hidden="true"
                    className="mt-1 size-3.5 shrink-0 fill-teal-300/25 text-teal-300"
                  />
                )}
              </p>
              {item.description && (
                <p className="mt-1 text-sm text-slate-300">
                  {item.description}
                </p>
              )}
            </div>
            <Link
              href={item.href}
              prefetch={false}
              className={cn(
                'inline-flex min-h-11 items-center gap-2 rounded-lg border border-teal-300/35 px-4 py-2 text-sm font-semibold text-teal-100 motion-safe:transition-colors hover:bg-teal-400/10',
                focusStyle
              )}
            >
              {item.actionLabel}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function LinkTreePage() {
  return (
    <div className="relative isolate min-h-screen bg-gradient-to-br from-slate-900 via-[#102b32] to-slate-900 text-white before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-[38rem] before:bg-[radial-gradient(ellipse_at_80%_0%,rgba(20,184,166,0.16),transparent_62%)]">
      <div className="mx-auto w-full max-w-6xl px-3.5 sm:px-8">
        <header className="flex items-center justify-between gap-x-2 gap-y-2 border-b border-white/10 py-3 sm:gap-4 sm:py-7">
          <div className="flex min-w-0 w-full items-center gap-2 sm:gap-4">
            <Image
              src="/img/logo/logo.webp"
              alt=""
              width={56}
              height={56}
              loading="eager"
              className="size-9 shrink-0 rounded-lg border border-white/15 sm:size-14 sm:rounded-xl sm:hidden"
            />
            <div>
              <p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Cristian Arias
              </p>
              <p className="sm:mt-0.5 text-2xs text-slate-300 sm:text-xs">
                {personalData.title}
              </p>
            </div>
          </div>
          <Image
            src="/img/logo/logo.webp"
            alt=""
            width={56}
            height={56}
            loading="eager"
            className="size-9 shrink-0 rounded-lg border border-white/15 sm:size-14 sm:rounded-xl hidden sm:block"
          />
          <div className="w-full flex justify-end items-center">
            <Link
              href="/"
              prefetch={false}
              className={cn(
                'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-2 text-sm font-medium text-slate-100 motion-safe:transition-colors hover:border-teal-300/45 hover:text-teal-200 sm:gap-2 sm:px-4',
                focusStyle
              )}
            >
              Portfolio
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </header>

        <main className="pb-10 pt-8 sm:py-14">
          <h1
            className={cn(
              'mb-6 flex items-center justify-center gap-3 text-center text-4xl font-semibold leading-tight tracking-tight text-teal-50 [text-shadow:0_1px_1.25rem_rgba(94,234,212,0.4)] sm:mb-9 sm:gap-5 sm:text-5xl',
              'before:h-px before:w-6 before:shrink-0 before:bg-gradient-to-r before:from-transparent before:to-teal-300/60 sm:before:w-12',
              'after:h-px after:w-6 after:shrink-0 after:bg-gradient-to-l after:from-transparent after:to-teal-300/60 sm:after:w-12'
            )}
          >
            Mis enlaces
          </h1>

          <FeaturedItems />

          <div className="space-y-14 sm:space-y-14">
            {linkTreeSections
              .filter(section => section.items.length > 0)
              .map(section => {
                if (section.kind === 'products') {
                  return <DigitalProducts key={section.id} section={section} />;
                }

                if (section.id === 'servicios-profesionales') {
                  return <ServicesSection key={section.id} section={section} />;
                }

                return <ShowcaseSection key={section.id} section={section} />;
              })}
          </div>
        </main>

        <footer className="border-t border-white/10 pb-4 pt-2 sm:pb-7 sm:pt-4">
          <nav aria-label="Perfiles y correo">
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 sm:gap-x-5">
              {profileLinks.map(({ id, label, href }) => {
                if (!href) return null;
                const Icon = profileIcons[id] ?? ArrowUpRight;

                return (
                  <li key={id}>
                    <a
                      href={href}
                      className={cn(
                        'inline-flex min-h-11 items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-300 motion-safe:transition-colors hover:bg-white/5 hover:text-teal-200',
                        focusStyle
                      )}
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-4 text-teal-300"
                      />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </footer>
      </div>
    </div>
  );
}
