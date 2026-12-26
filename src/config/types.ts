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
    formulario: {
      titulo: string;
      subtitulo: string;
      boton: string;
      franjasHorarias: string[];
    };
  };
  resenas: {
    titulo: string;
    calificacion: string;
    cantidad: number;
    ctaVerTodas: string;
    ctaDejarResena: string;
    items: {
      id: string;
      autor: string;
      hace: string;
      servicio: string;
      rating: number;
      texto: string;
    }[];
  };
  servicios: {
    kicker: string;
    titulo: string;
    subtitulo: string;
    items: {
      id: string;
      nombre: string;
      categoria: string;
      duracion: string;
      descripcion: string;
      imagen: string;
    }[];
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
