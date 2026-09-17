import { mkdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'

const ORIGEN =
  'https://fonts.googleapis.com/css2?family=Fraunces:SOFT,WONK,opsz,wght@0..100,0..1,9..144,400..900&family=Karla:wght@300..800&display=swap'
const CARPETA = 'public/fuentes'
const HOJA = 'src/fuentes.css'
const NAVEGADOR =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'

async function traer(url, tipo) {
  const respuesta = await fetch(url, { headers: { 'User-Agent': NAVEGADOR } })
  if (!respuesta.ok) throw new Error(`${respuesta.status} al pedir ${url}`)
  return tipo === 'texto' ? respuesta.text() : Buffer.from(await respuesta.arrayBuffer())
}

function nombrar(url, indice) {
  const limpio = url.split('?')[0]
  const familia = limpio.includes('/fraunces/') ? 'fraunces' : limpio.includes('/karla/') ? 'karla' : 'fuente'
  return `${familia}-${String(indice).padStart(2, '0')}.woff2`
}

const css = await traer(ORIGEN, 'texto')
const urls = [...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map((m) => m[1]))]

if (urls.length === 0) throw new Error('Google Fonts no devolvió ninguna URL de woff2')

await rm(CARPETA, { recursive: true, force: true })
await mkdir(CARPETA, { recursive: true })

let hoja = css
let total = 0

for (const [indice, url] of urls.entries()) {
  const archivo = nombrar(url, indice + 1)
  const bytes = await traer(url, 'binario')
  await writeFile(path.join(CARPETA, archivo), bytes)
  hoja = hoja.split(url).join(`/fuentes/${archivo}`)
  total += bytes.length
  console.log(`  ${(bytes.length / 1024).toFixed(0).padStart(5)} kB  ${CARPETA}/${archivo}`)
}

if (!hoja.includes('font-display')) {
  hoja = hoja.replace(/@font-face\s*\{/g, '@font-face {\n  font-display: swap;')
}

await writeFile(HOJA, hoja)

console.log(`\n${HOJA}  ${urls.length} ficheros, ${(total / 1024).toFixed(0)} kB en total`)
console.log('Ahora: importa "./fuentes.css" al principio de src/index.css y borra el <link> de Google en index.html')
