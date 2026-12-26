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

  document.title = cliente.seo.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };

  setMeta('meta[name="description"]', cliente.seo.description);
  setMeta('meta[property="og:title"]', cliente.seo.title);
  setMeta('meta[property="og:description"]', cliente.seo.description);
  setMeta('meta[property="og:image"]', cliente.seo.ogImage);

  const schemaEl = document.getElementById('local-business-schema');
  if (schemaEl) {
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': cliente.seo.schemaType || 'LocalBusiness',
      name: `${cliente.marca.nombre} — ${cliente.marca.subtitulo}`,
      description: cliente.seo.description,
      url: cliente.seo.url,
      telephone: cliente.contacto.whatsappDisplay,
      email: cliente.contacto.email,
      image: cliente.seo.ogImage,
      priceRange: cliente.seo.priceRange,
      address: {
        '@type': 'PostalAddress',
        ...cliente.seo.direccionPostal,
      },
      areaServed: cliente.ubicacion.zonasAtencion,
      sameAs: [cliente.contacto.instagramUrl, cliente.contacto.googleMapsUrl].filter(Boolean),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: cliente.resenas.calificacion,
        reviewCount: cliente.resenas.cantidad,
      },
    };
    schemaEl.textContent = JSON.stringify(schemaData);
  }
}
