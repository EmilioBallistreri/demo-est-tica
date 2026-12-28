import rawConfig from './cliente.json';
import { ClienteConfig } from './types';

export const cliente: ClienteConfig = rawConfig as ClienteConfig;

export function buildWhatsAppUrl(message?: string): string {
  const cleanPhone = cliente.contacto.whatsappNumero.replace(/\D/g, '');
  const text = encodeURIComponent(message || cliente.contacto.mensajeBaseWhatsapp);
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export function applyClientThemeAndSeo(): void {
  const root = document.documentElement;
  const p = cliente.paleta;

  root.style.setProperty('--color-bg', p.fondo);
  root.style.setProperty('--color-surface', p.superficie);
  root.style.setProperty('--color-card', p.tarjeta);
  root.style.setProperty('--color-border', p.borde);
  root.style.setProperty('--color-primary', p.primario);
  root.style.setProperty('--color-accent', p.acento);
  root.style.setProperty('--color-accent-hover', p.acentoHover);
  root.style.setProperty('--color-text', p.texto);
  root.style.setProperty('--color-text-muted', p.textoSecundario);
  root.style.setProperty('--color-whatsapp', p.whatsapp);
  root.style.setProperty('--color-whatsapp-hover', p.whatsappHover);

  applyRouteSeo({
    title: cliente.seo.title,
    description: cliente.seo.description,
    path: '/',
  });
}

export interface RouteSeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  extraSchema?: Record<string, unknown>[];
}

export function applyRouteSeo({
  title,
  description,
  path,
  ogImage,
  extraSchema = [],
}: RouteSeoOptions): void {
  document.title = title;

  const baseUrl = cliente.seo.url.replace(/\/$/, '');
  const canonicalUrl = path === '/' ? `${baseUrl}/` : `${baseUrl}${path}`;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:image"]', ogImage || cliente.seo.ogImage);

  let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.content = canonicalUrl;

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  const schemaEl = document.getElementById('local-business-schema');
  if (schemaEl) {
    const localBusiness = {
      '@type': cliente.seo.schemaType || 'LocalBusiness',
      '@id': `${baseUrl}/#organization`,
      name: `${cliente.marca.nombre} — ${cliente.marca.subtitulo}`,
      description: cliente.seo.description,
      url: baseUrl,
      telephone: cliente.contacto.whatsappDisplay,
      email: cliente.contacto.email,
      image: cliente.seo.ogImage,
      priceRange: cliente.seo.priceRange,
      address: {
        '@type': 'PostalAddress',
        ...cliente.seo.direccionPostal,
      },
      areaServed: cliente.zonas.items.map((z) => z.nombre),
      sameAs: [cliente.contacto.instagramUrl, cliente.contacto.googleMapsUrl].filter(Boolean),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: cliente.resenas.calificacion,
        reviewCount: cliente.resenas.cantidad,
      },
    };

    const graph = [localBusiness, ...extraSchema];
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }
}
