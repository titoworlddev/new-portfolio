import type { ReactNode } from 'react';
import type { Metadata } from 'next';

const title = 'Aplicaciones y servicios | Cristian Arias';
const description = 'Descubre las aplicaciones web y móviles de Cristian Arias y contacta para tu próximo proyecto.';
const url = 'https://titoworld.dev/link-tree';
const logo = 'https://titoworld.dev/img/logo/logo.webp';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: 'Cristian Arias',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: logo, width: 512, height: 512, alt: 'Logo de Cristian Arias' }]
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: [logo]
  }
};

export default function LinkTreeLayout({ children }: { children: ReactNode }) {
  return children;
}
