import rawConfig from './cliente.json';
import { ClienteConfig } from './types';

export const cliente: ClienteConfig = rawConfig as ClienteConfig;

export function buildWhatsAppUrl(message?: string): string {
  const cleanPhone = cliente.contacto.whatsappNumero.replace(/\D/g, '');
  const text = encodeURIComponent(message || cliente.contacto.mensajeBaseWhatsapp);
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

function toAbsoluteUrl(pathOrUrl: string, baseUrl: string): string {
  if (!pathOrUrl) return baseUrl;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${baseUrl}${normalizedPath}`;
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
  robots?: string;
  extraSchema?: Record<string, unknown>[];
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function applyRouteSeo({
  title,
  description,
  path,
  ogImage,
  robots = 'index, follow',
  extraSchema = [],
}: RouteSeoOptions): void {
  document.title = title;

  const baseUrl = cliente.seo.url.replace(/\/$/, '');
  const canonicalUrl = path === '/' ? `${baseUrl}/` : `${baseUrl}${path}`;
  const absoluteOgImage = toAbsoluteUrl(ogImage || cliente.seo.ogImage, baseUrl);

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', robots);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', absoluteOgImage);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', absoluteOgImage);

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
      image: toAbsoluteUrl(cliente.seo.ogImage, baseUrl),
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
