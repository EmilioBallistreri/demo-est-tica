# Plantilla Web Local de Conversión & SEO Multi-Página (Demo Estética — ELÉA)

Plantilla estandarizada y liviana basada en el modelo de posicionamiento local por páginas (**Inicio + Servicios + Zonas + Turnero / Agenda de Visita + Reseñas con filtro inteligente**). Todo el contenido, paleta, rubro y modo de reserva se configura desde un único archivo JSON.

## Arquitectura SEO por páginas (modelo Crece Local)

- `/` — **Inicio** resumido de alta conversión con turnero interactivo en el hero, reseñas con filtro inteligente, servicios destacados y zonas clickeables.
- `/servicios` y `/servicios/:slug` — **Página exclusiva de servicios** y una página individual SEO por cada tratamiento (con ficha clínica, beneficios, FAQ, Schema `Service` + `FAQPage` + `BreadcrumbList` y turnero preseleccionado).
- `/zonas` y `/zonas/:slug` — **Página exclusiva de zonas** y una página local por cada barrio/localidad atendida (accesos, tiempos de viaje, servicios recomendados, FAQ local y mapa).
- `/turnos` — **Turnero online** o **Agenda de visita a domicilio** (según `agenda.modo` en `cliente.json`).
- `/resenas` — **Página de reseñas y calificador con filtro** (ideal para enviar por WhatsApp luego de cada atención).

## Lógica de Turnero vs. Agenda de Visita (`agenda.modo`)

Configurá `agenda.modo` en [src/config/cliente.json](src/config/cliente.json):

- `"turnero"` — Para **estética, peluquería, barbería, depilación, uñas, consultorios**: permite elegir servicio, profesional, día del calendario y horario disponible, genera código de reserva, botón de WhatsApp y enlace para Google Calendar.
- `"visita"` — Para **servicios a domicilio** (plomería, gasistas, aire acondicionado, electricistas, etc.): cambia automáticamente los textos a **Agenda de visita**, habilita selector de barrio/zona y campo obligatorio de dirección de la visita.

## Sistema de reseñas con filtro inteligente (`resenas.filtro`)

- **1 a 3 estrellas** (`< umbralGoogle`): intercepta la calificación y muestra un **formulario de mensaje interno privado** dirigido a la dirección del negocio (nunca redirige a Google). Soporta webhook opcional (`webhookUrl`).
- **4 o 5 estrellas** (`>= umbralGoogle`): agradece y dirige directamente al enlace oficial de reseñas de Google (`contacto.googleWriteReviewUrl`).

## Cómo reutilizar esta plantilla para un nuevo cliente (en 5 minutos)

1. Editá [src/config/cliente.json](src/config/cliente.json): `marca`, `paleta`, `contacto`, `agenda` (`"turnero"` o `"visita"`), `seo`, `hero`, `resenas`, `servicios` (con `slug`), `zonas` (con `slug`), `galeria` y `ubicacion`.
2. Reemplazá las imágenes en `public/images/`.
3. Actualizá `public/sitemap.xml`, `public/robots.txt` y los meta tags base en `index.html`.

## Comandos

```bash
npm install
npm run dev
npm run build
```
