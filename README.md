# Elevator Labs — sitio web

Sitio público de Elevator Labs (`elevatorlabs.io`): empresa que impulsa la eficiencia operativa y la mejora de procesos con tecnología (automatización, software a medida, apps, SaaS, integraciones e IA). Angular 22 (standalone, zoneless, signals) prerenderizado a HTML estático (SSG), con modo claro y oscuro y SEO completo.

## Estructura

| Ruta | Qué contiene |
|---|---|
| `src/app/layout/` | `SiteLayout`: cabecera, pie y `<router-outlet>` de las páginas del sitio. |
| `src/app/pages/home/` | Portada. |
| `src/app/pages/services/` | Una página por servicio (`/servicios/…`). |
| `src/app/pages/legal/` | Las 5 páginas legales (4 idiomas) y `legal-page.ts` (selector de idioma e índice). |
| `src/app/pages/not-found/` | Página 404. |
| `src/app/seo/` | `page-meta.ts` (title, description, JSON-LD de cada ruta), `legal-titles.ts` y `seo.service.ts` (escribe los metadatos al navegar y al prerenderizar). |
| `src/app/core/site-effects.ts` | Tema con transición, menú móvil, cargador, apariciones al hacer scroll, parallax, formulario y FAQ. |
| `src/styles.css` | Estilos globales (tokens de claro y oscuro, componentes, fuentes). Sin Tailwind. |
| `public/` | Recursos estáticos con su ruta pública: `assets/images/`, `fonts/`, `bimi/`, `robots.txt`. |
| `scripts/prerender-finalize.mjs` | Postproceso del build (ver abajo). |
| `scripts/og.html` | Plantilla de la imagen para redes y de los iconos PNG. |
| `sws.toml` | Configuración de static-web-server: redirecciones, caché y cabeceras de seguridad. |

## Desarrollo

Requiere Node 24.

```bash
npm install
npm start          # servidor de desarrollo
npm run build      # prerenderiza en dist/elevatorlabs-landing/browser
npm run check      # typecheck + pruebas (vitest)
```

`npm run build` ejecuta `ng build` y luego `scripts/prerender-finalize.mjs`, que:

- deja las URLs limpias (`servicios/x/index.html` pasa a `servicios/x.html`) y genera `404.html`;
- inserta el CSS en línea y borra la hoja suelta;
- genera `sitemap.xml` con URLs limpias;
- **falla** si dos páginas comparten `title` o `description`, y avisa si un título pasa de 70 caracteres o una descripción de 165;
- calcula el hash sha256 de los scripts en línea y **falla** si alguno no figura en el `script-src` de `sws.toml`. Si cambia el script del tema o la versión de Angular, copia los hashes nuevos que indica el error.

## Pruebas

`npm run check` comprueba que todas las rutas tengan título y descripción únicos y dentro de los límites, y que la canonical sea correcta (sin barra final salvo la portada). Antes de publicar, revisa en el navegador (escritorio y móvil, claro y oscuro) y valida los datos estructurados en [Rich Results Test](https://search.google.com/test/rich-results).

## Despliegue

El `Dockerfile` compila el sitio y lo sirve con `joseluisq/static-web-server:2.44.1-alpine` y `sws.toml`. Las URLs limpias responden 200 sin redirección; las `.html` antiguas (`/index.html`, `/servicios/*.html`, páginas legales) responden 301 a su URL limpia; una ruta inexistente devuelve 404 con la página 404. El HTML se revalida siempre y los `.js`/`.css` con hash y las fuentes se guardan un año (inmutables). No hay variables ni secretos.

## Páginas y SEO

Cada página tiene `title` y `description` propios, canonical absoluta, `hreflang` (`es` y `x-default`), Open Graph, Twitter card y JSON-LD (`Organization` y `WebSite` comunes más `WebPage`, `Service`, `BreadcrumbList`, `FAQPage`). Los metadatos del primer pintado salen del prerenderizado; al navegar dentro del sitio, `SeoService` los actualiza cargando `page-meta` bajo demanda.

| URL | Búsqueda principal |
|---|---|
| `/` | eficiencia operativa, empresa de desarrollo de software en Colombia |
| `/servicios/mejora-de-procesos` | mejora de procesos, eficiencia operativa |
| `/servicios/integraciones-e-inteligencia-artificial` | automatización de procesos, integraciones, IA para empresas |
| `/servicios/desarrollo-de-software-a-medida` | desarrollo de software a medida |
| `/servicios/desarrollo-de-aplicaciones-moviles` | desarrollo de aplicaciones móviles |
| `/servicios/desarrollo-saas` | desarrollo de plataformas SaaS |
| `/servicios/cloud-devops-y-auditoria` | cloud, DevOps, auditoría de software |

**Añadir una página de servicio:** crea el componente en `src/app/pages/services/`, añade su ruta en `src/app/app.routes.ts`, su entrada en `PAGE_META` (`src/app/seo/page-meta.ts`) y su enlace en `site-layout.html`. El build la prerenderiza y la mete en el sitemap.

## Diseño

- Lenguaje editorial: columnas asimétricas, filetes finos en lugar de tarjetas, turquesa `#2dd4bf` solo como acento sobre negro `#060708` o blanco.
- Tema: sigue la preferencia del sistema; el botón de la cabecera lo fija en `localStorage` (`theme`). Un script en línea del `<head>` lo aplica antes de pintar. Al cambiarlo, el nuevo tema se abre como unas puertas de ascensor (View Transitions API); sin soporte hace un fundido, y con «reducir movimiento» cambia sin animación.
- Cargador inicial (una vez por visita, ~2,8 s): logo grande, ascensor, puertas que se abren y logo que vuela a la cabecera. No sale con «reducir movimiento»; el contenido ya está en el HTML.
- Scroll: apariciones escalonadas y parallax suave del tablero del hero; se desactivan con «reducir movimiento».
- Tipografías: Sora (títulos) e Inter (texto), auto-alojadas en `public/fonts/` con preload.
- Carrusel de tecnologías: logos en `public/assets/images/tech/`; en gris y a color al pasar el cursor.

## Imágenes para redes

`public/assets/images/og/elevator-labs.png` (1200×630) y los iconos PNG se generan desde `scripts/og.html` con Chrome sin interfaz:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=4000 --window-size=1200,630 --screenshot="$PWD/public/assets/images/og/elevator-labs.png" "file://$PWD/scripts/og.html"
```

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=4000 --window-size=512,512 --screenshot="$PWD/public/assets/images/logos/elevator-labs-512.png" "file://$PWD/scripts/og.html#icon" && sips -z 180 180 public/assets/images/logos/elevator-labs-512.png --out public/assets/images/logos/apple-touch-icon.png
```

## Formulario de contacto

Envía a `info@elevatorlabs.io` con [FormSubmit](https://formsubmit.co) (endpoint `/ajax/`, sin cuenta). La primera vez FormSubmit manda un correo de activación que hay que confirmar una vez. Lleva un campo trampa (`_honey`). Para cambiar de proveedor, cambia el `action` en `home.html`, la lógica en `site-effects.ts` y `connect-src`/`form-action` del CSP en `sws.toml`.

## Páginas legales

En español, inglés, portugués y francés (prevalece el español), con selector de idioma (`?lang=es|en|pt|fr`).

| Página | URL |
|---|---|
| Términos y Condiciones Generales (marco de todos los productos) | `/terms-of-service` |
| Términos de servicio de Pulso | `/pulso/terms-of-service` |
| Política de tratamiento de datos de Pulso | `/pulso/privacy-policy` |
| Términos de servicio de Talai | `/talai/terms-of-service` |
| Política de tratamiento de datos de Talai | `/talai/privacy-policy` |
| Términos de servicio de Enjambre | `/enjambre/terms-of-service` |
| Política de tratamiento de datos de Enjambre | `/enjambre/privacy-policy` |

- Titular: Elevator Labs como nombre comercial de su titular, con domicilio en Medellín; ley colombiana (Leyes 527 de 1999, 1480 de 2011 y 1581 de 2012). Al constituir la sociedad, actualiza «Identificación del titular» y el «Responsable» de la política de datos.
- Al cambiar un texto, cámbialo en los cuatro idiomas, conserva los `id` de sección y actualiza «Última actualización». Si el cambio es sustancial, los términos obligan a avisar con 15 días (30 si es un precio).
- Compromisos operativos que los textos prometen: registros técnicos 90 días como máximo, copias de seguridad que roten en 30 días, retracto con devolución en 30 días y respuesta a consultas (10 días hábiles) y reclamos (15 días hábiles) en `info@elevatorlabs.io`.
