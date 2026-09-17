import { mkdir, writeFile } from 'node:fs/promises'
import { proyectos } from '../src/data/projects.js'
import { resolverSitio } from './sitio.mjs'

const CARPETA = 'public'

const sitio = resolverSitio()
const hoy = new Date().toISOString().slice(0, 10)

await mkdir(CARPETA, { recursive: true })

const robots = sitio
  ? `User-agent: *\nAllow: /\n\nSitemap: ${sitio}/sitemap.xml\n`
  : 'User-agent: *\nAllow: /\n'

await writeFile(`${CARPETA}/robots.txt`, robots)
console.log(`${CARPETA}/robots.txt`)

if (!sitio) {
  console.log('sin dominio conocido: define SITIO=https://tu-dominio para generar el sitemap')
  process.exit(0)
}

const IDIOMAS = ['es', 'en']
const POR_DEFECTO = 'en'

const sufijos = ['', ...proyectos.map((proyecto) => `/proyectos/${proyecto.slug}`)]

const entradas = IDIOMAS.flatMap((idioma) =>
  sufijos.map((sufijo) => ({ idioma, sufijo, loc: `${sitio}/${idioma}${sufijo}` }))
)

const cuerpo = entradas
  .map((entrada) => {
    const alternos = IDIOMAS.map(
      (otro) => `    <xhtml:link rel="alternate" hreflang="${otro}" href="${sitio}/${otro}${entrada.sufijo}" />`
    )
    alternos.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${sitio}/${POR_DEFECTO}${entrada.sufijo}" />`
    )

    return [
      '  <url>',
      `    <loc>${entrada.loc}</loc>`,
      ...alternos,
      `    <lastmod>${hoy}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${entrada.sufijo === '' ? '1.0' : '0.7'}</priority>`,
      '  </url>'
    ].join('\n')
  })
  .join('\n')

await writeFile(
  `${CARPETA}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${cuerpo}\n</urlset>\n`
)

console.log(`${CARPETA}/sitemap.xml  ${entradas.length} urls  ${sitio}`)
