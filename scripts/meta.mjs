import { readFile, writeFile } from 'node:fs/promises'
import { resolverSitio } from './sitio.mjs'
import en from '../src/i18n/en.js'

const ARCHIVO = 'dist/index.html'
const IMAGEN = '/og.png'

const sitio = resolverSitio()

if (!sitio) {
  console.log('sin dominio conocido: define SITIO=https://tu-dominio para absolutizar las metas sociales')
  process.exit(0)
}

const titulo = en.meta.titulo
const descripcion = en.hero.titulo
const imagen = `${sitio}${IMAGEN}`

const metas = [
  ['og:title', titulo],
  ['og:description', descripcion],
  ['og:image', imagen],
  ['og:image:alt', `${en.hero.nombre} — ${en.hero.rol}`],
  ['og:url', `${sitio}/en`],
  ['og:type', 'website'],
  ['og:locale', 'en_US'],
  ['og:locale:alternate', 'es_ES'],
  ['og:site_name', en.hero.nombre]
]

const nombradas = [
  ['twitter:card', 'summary_large_image'],
  ['twitter:title', titulo],
  ['twitter:description', descripcion],
  ['twitter:image', imagen]
]

let html = await readFile(ARCHIVO, 'utf8')

function fijar(atributo, clave, valor) {
  const escapado = valor.replace(/"/g, '&quot;')
  const patron = new RegExp(`<meta ${atributo}="${clave}"[^>]*>`)
  const etiqueta = `<meta ${atributo}="${clave}" content="${escapado}" />`

  if (patron.test(html)) {
    html = html.replace(patron, etiqueta)
    return
  }

  html = html.replace('</head>', `    ${etiqueta}\n  </head>`)
}

metas.forEach(([clave, valor]) => fijar('property', clave, valor))
nombradas.forEach(([clave, valor]) => fijar('name', clave, valor))

await writeFile(ARCHIVO, html)

console.log(`${ARCHIVO}  metas sociales absolutas sobre ${sitio}`)
console.log(`  og:image      ${imagen}`)
console.log(`  og:description ${descripcion}`)
