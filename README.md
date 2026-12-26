# Plantilla Web Local de Conversión (Demo Estética — ELÉA)

Plantilla estandarizada y liviana para generar demos rápidas de sitios web locales (estética, peluquería, talleres, clínicas, servicios a domicilio, etc.) a partir de la ficha de Google e Instagram del cliente.

## Cómo reutilizar esta plantilla para un nuevo cliente (en 5 minutos)

1. **Editá un único archivo de configuración**: [src/config/cliente.json](src/config/cliente.json)
   - `marca`: nombre, subtítulo, rubro, barrio/zona y `logoUrl` (si queda vacío usa el monograma vectorial).
   - `paleta`: colores de fondo, superficie, botón primario, acento, texto y WhatsApp (se aplican automáticamente por variables CSS).
   - `contacto`: número de WhatsApp (solo dígitos con código de país), teléfono, email, Instagram, link de turnero externo (opcional), enlaces de Google Maps y reseñas de Google.
   - `seo`: `<title>`, `<meta description>`, imagen Open Graph y `schemaType` (`BeautySalon`, `HairSalon`, `AutoRepair`, `LocalBusiness`, etc.) para JSON-LD.
   - `hero`, `resenas`, `servicios`, `galeria`, `ubicacion` y `cierre`.
2. **Reemplazá las imágenes** en `public/images/` manteniendo las rutas o actualizándolas en `src/config/cliente.json`.
3. **(Opcional para crawlers sin JS)** Actualizá el `<title>`, `<meta name="description">` y el bloque JSON-LD por defecto en `index.html`.

## Comandos

```bash
npm install
npm run dev
npm run build
```
