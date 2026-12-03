import { personalData } from './personal-data';
import { projectsData } from './projectsData';

export interface CatalogItem {
  id: string;
  title: string;
  description?: string;
  href: string;
  actionLabel: string;
  actionIcon?: 'play';
  image?: string;
  featured?: boolean;
  featuredOrder?: number;
  featuredDescription?: string;
}

export interface CatalogSection {
  kind?: 'links';
  id: string;
  title: string;
  items: CatalogItem[];
}

export interface DigitalProduct extends Omit<CatalogItem, 'actionIcon'> {
  price?: string;
  affiliate?: {
    href: string;
    commission?: string;
  };
}

export interface ProductSection {
  kind: 'products';
  id: string;
  title: string;
  items: DigitalProduct[];
}

type LinkTreeSection = CatalogSection | ProductSection;

interface AppDetails {
  host: string;
  description: string;
  actionLabel: string;
  image?: string;
  featured?: boolean;
  featuredOrder?: number;
  featuredDescription?: string;
}

export function getFeaturedItems(sections: readonly LinkTreeSection[]) {
  const featured = sections.flatMap(section => {
    const items: readonly (CatalogItem | DigitalProduct)[] = section.items;

    return items
      .filter(item => item.featured === true)
      .map(item => ({
        key: `${section.id}/${item.id}`,
        category: section.title,
        item
      }));
  });

  return featured.sort(({ item: first }, { item: second }) => {
    const firstOrder = first.featuredOrder ?? Number.POSITIVE_INFINITY;
    const secondOrder = second.featuredOrder ?? Number.POSITIVE_INFINITY;

    if (firstOrder === secondOrder) return 0;
    return firstOrder < secondOrder ? -1 : 1;
  });
}

function appFromProject(selector: string, details: AppDetails): CatalogItem {
  const project = projectsData.find(project => project.selector === selector);
  const origin = `https://${details.host}`;
  const href = project?.links.find(
    link => link === origin || link.startsWith(`${origin}/`)
  );

  if (!project || !href) {
    throw new Error(
      `No se ha encontrado el enlace de ${selector} en ${details.host}`
    );
  }

  return {
    id: selector,
    title: project.title,
    description: details.description,
    href,
    actionLabel: details.actionLabel,
    actionIcon: details.host === 'play.google.com' ? 'play' : undefined,
    image: details.image ?? project.img,
    featured: details.featured,
    featuredOrder: details.featuredOrder,
    featuredDescription: details.featuredDescription
  };
}

const googlePlay = {
  host: 'play.google.com',
  actionLabel: 'Ver en Google Play'
};

export const linkTreeSections: LinkTreeSection[] = [
  {
    kind: 'products',
    id: 'productos-digitales',
    title: 'Productos digitales',
    items: [
      {
        id: 'kit-ecommerce-ia',
        title: 'Kit Ecommerce IA',
        featured: true,
        featuredOrder: 1,
        featuredDescription: 'Fotos de producto con IA.',
        description:
          'Guía y prompts para convertir tus fotos de proveedor en una galería de ocho imágenes con ChatGPT o Gemini.',
        image: '/img/productos/kit-ecommerce-ia.webp',
        price: '14,90 € · Pago único',
        href: 'https://kit-ecommerce-ia.pages.dev/',
        actionLabel: 'Descubrir la guía',
        affiliate: {
          href: 'https://affiliate.hotmart.com/affiliate-recruiting/view/38318108685935',
          commission: '50 % de comisión por venta atribuida'
        }
      }
    ]
  },
  {
    id: 'aplicaciones',
    title: 'Mis aplicaciones',
    items: [
      appFromProject('atrevete', {
        host: 'atrevete.app',
        featured: true,
        featuredOrder: 2,
        featuredDescription: 'Juego de cartas para grupos, parejas y equipos.',
        actionLabel: 'Ver Atrévete',
        description: 'Juego móvil de cartas para grupos, parejas y equipos.',
        image: '/img/trabajos/programacion/atrevete/icon.png'
      }),
      appFromProject('trillo-budget', {
        featured: true,
        featuredOrder: 4,
        featuredDescription: 'Presupuesto mensual 50/30/20.',
        host: 'trillobudget.com',
        actionLabel: 'Ver Trillo Budget',
        description:
          'Organiza tus ingresos, gastos y ahorro en una sola vista con la regla 50/30/20.'
      }),
      appFromProject('somni', {
        ...googlePlay,
        featured: true,
        featuredOrder: 3,
        featuredDescription: 'Relájate y duerme mejor.',
        description: 'Combina sonidos ambientales para relajarte y dormir.'
      }),
      appFromProject('moonset', {
        host: 'moonsettimer.com',
        featured: true,
        featuredOrder: 5,
        featuredDescription: 'Apagado y reposo del ordenador desde Android.',
        actionLabel: 'Ver Moonset',
        description:
          'Programa el apagado o el reposo del ordenador y controla el temporizador desde Android.',
        image: '/img/trabajos/programacion/moonset/icon.svg'
      }),
      appFromProject('randomx', {
        ...googlePlay,
        description:
          'Organiza sorteos, elige al azar y prepara juegos en grupo.',
        image: '/img/trabajos/programacion/random_x/randomx-presentation.webp'
      }),
      appFromProject('operit', {
        ...googlePlay,
        description: 'Calculadora básica y científica para el día a día.',
        image: '/img/trabajos/programacion/operit/operit-presentation.webp'
      })
    ]
  },
  {
    id: 'servicios-profesionales',
    title: 'Servicios profesionales',
    items: [
      {
        id: 'desarrollo',
        title:
          'Desarrollo web, aplicaciones móviles, automatización y asistentes de IA',
        href: '/#contacto',
        actionLabel: 'Cuéntame tu proyecto'
      }
    ]
  }
];

export const profileLinks = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: personalData.socials.find(profile => profile.name === 'LinkedIn')?.url
  },
  {
    id: 'github',
    label: 'GitHub',
    href: personalData.socials.find(profile => profile.name === 'GitHub')?.url
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@cristianam_91'
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/cristian_am91/'
  },
  {
    id: 'email',
    label: 'Correo',
    href: `mailto:${personalData.email}`
  }
] as const;
