# Portfolio · Marcos Pérez

[![CI](https://github.com/MarcosJVPR/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/MarcosJVPR/portfolio/actions/workflows/ci.yml)

Portfolio personal bilingüe (ES/EN): [marcosjvpr.vercel.app](https://marcosjvpr.vercel.app)

React 18, Vite 8, Tailwind CSS 4, React Router 7, GSAP y Lenis. Tests con Vitest y
Testing Library.

## Desarrollo

```bash
npm install
npm run dev
npm test
npm run build
```

La integración continua ejecuta los tests y el build con Node 22.

## Rutas

| Ruta | Contenido |
|---|---|
| `/es`, `/en` | Portada |
| `/es/proyectos/:slug`, `/en/proyectos/:slug` | Ficha de cada proyecto |
| Cualquier otra | Página 404 |

`/` redirige al idioma guardado o al detectado en el navegador. `vercel.json` reescribe
todas las rutas a `index.html` para que funcionen al recargar.

## Estructura

```
src/
  paginas/      portada, ficha de proyecto y 404
  components/   portada, carrusel, barra, pie, diagramas y metadatos
  estudio/      intro, nube 3D, manifiesto, experiencia, cierre, música y scroll
  data/         proyectos, diagramas de arquitectura y rutas de los medios
  i18n/         textos en español e inglés
  test/         tests
scripts/        capturas, imágenes, fuentes, sitemap y metadatos
medios/         imágenes originales
public/         ficheros servidos, con las imágenes ya convertidas a WebP
```

## Detalles técnicos

- **Animación:** las secciones se animan con GSAP ScrollTrigger sobre el scroll de Lenis.
  Ninguno de los dos se activa con `prefers-reduced-motion`.
- **Nube 3D:** transformaciones CSS con perspectiva, calculadas a partir del avance del scroll.
- **Música:** se descarga solo al activar el sonido y se detiene con la pestaña oculta.
- **SEO:** metadatos por ruta e idioma, datos estructurados y sitemap generado en el build.
- **Seguridad:** `vercel.json` define CSP, HSTS y el resto de cabeceras.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run capturas` | Captura las webs de los proyectos con Playwright en `medios/projects` |
| `npm run imagenes` | Convierte las imágenes de `medios/` a WebP en `public/` |
| `npm run og` | Genera la imagen para redes sociales |
| `npm run cv` | Escribe los metadatos del PDF del CV |
| `npm run fuentes` | Descarga las fuentes y genera `src/fuentes.css` |

Las imágenes se sirven con caché `immutable` de un año: al sustituir una hay que cambiarle
el nombre.

## Despliegue

Vercel, con el preset de Vite y salida en `dist`. No necesita variables de entorno. Fuera de
Vercel, `SITIO` define el dominio para el sitemap y las metas sociales.
