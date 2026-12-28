export type AgendaModo = 'turnero' | 'visita';

export interface ServicioFaq {
  pregunta: string;
  respuesta: string;
}

export interface ServicioItem {
  id: string;
  slug: string;
  nombre: string;
  categoria: string;
  duracion: string;
  sesiones: string;
  recuperacion: string;
  descripcion: string;
  descripcionCompleta: string;
  idealPara: string;
  beneficios: string[];
  imagen: string;
  preguntas: ServicioFaq[];
}

export interface ZonaItem {
  slug: string;
  nombre: string;
  tipo: string;
  tiempoViaje: string;
  descripcionCorta: string;
  descripcionSeo: string;
  accesos: string[];
  serviciosDestacados: string[];
  preguntas: ServicioFaq[];
}

export interface ProfesionalItem {
  id: string;
  nombre: string;
  rol: string;
  matricula?: string;
  especialidad: string;
  imagen?: string;
}

export interface ClienteConfig {
  marca: {
    nombre: string;
    subtitulo: string;
    rubro: string;
    zona: string;
    ciudad: string;
    logoUrl: string;
    descripcionCorta: string;
  };
  paleta: {
    fondo: string;
    superficie: string;
    tarjeta: string;
    borde: string;
    primario: string;
    acento: string;
    acentoHover: string;
    texto: string;
    textoSecundario: string;
    whatsapp: string;
    whatsappHover: string;
  };
  contacto: {
    whatsappNumero: string;
    whatsappDisplay: string;
    mensajeBaseWhatsapp: string;
    telefono: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    turneroUrl: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
    googleReviewsUrl: string;
    googleWriteReviewUrl: string;
  };
  agenda: {
    modo: AgendaModo;
    etiquetaNav: string;
    ctaBoton: string;
    titulo: string;
    subtitulo: string;
    tituloHero: string;
    subtituloHero: string;
    diasHabiles: number[]; // 0 = Dom, 1 = Lun ... 6 = Sab
    horariosSemana: string[];
    horariosSabado: string[];
    requiereDireccion: boolean;
    politicaCancelacion: string;
    profesionales: ProfesionalItem[];
  };
  seo: {
    title: string;
    description: string;
    url: string;
    ogImage: string;
    schemaType: string;
    priceRange: string;
    direccionPostal: {
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
  };
  hero: {
    kicker: string;
    h1: string;
    bajada: string;
    ctaPrincipal: string;
    ctaSecundario: string;
    imagenPrincipal: string;
    imagenAlt: string;
    datosConfianza: {
      etiqueta: string;
      valor: string;
      detalle: string;
    }[];
  };
  resenas: {
    titulo: string;
    calificacion: string;
    cantidad: number;
    ctaVerTodas: string;
    ctaDejarResena: string;
    filtro: {
      habilitado: boolean;
      umbralGoogle: number;
      tituloWidget: string;
      subtituloWidget: string;
      mensajePositivo: string;
      ctaGoogle: string;
      mensajeNegativo: string;
      ctaInterno: string;
      mensajeConfirmacionInterna: string;
      webhookUrl: string;
    };
    items: {
      id: string;
      autor: string;
      hace: string;
      servicio: string;
      zona?: string;
      rating: number;
      texto: string;
    }[];
  };
  servicios: {
    kicker: string;
    titulo: string;
    subtitulo: string;
    tituloPagina: string;
    subtituloPagina: string;
    items: ServicioItem[];
  };
  zonas: {
    kicker: string;
    titulo: string;
    subtitulo: string;
    tituloPagina: string;
    subtituloPagina: string;
    items: ZonaItem[];
  };
  galeria: {
    kicker: string;
    titulo: string;
    fotos: {
      src: string;
      alt: string;
      etiqueta: string;
    }[];
  };
  ubicacion: {
    kicker: string;
    titulo: string;
    direccion: string;
    referencia: string;
    horarios: {
      dias: string;
      horas: string;
    }[];
    zonasAtencion: string[];
  };
  cierre: {
    kicker: string;
    titulo: string;
    bajada: string;
    ctaTexto: string;
  };
  legal: {
    aviso: string;
  };
}
