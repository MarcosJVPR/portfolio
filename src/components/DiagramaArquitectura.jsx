import { useLang } from '../i18n/LanguageContext'

const ANCHO_COLUMNA = 226
const HUECO_COLUMNA = 46
const ALTO_NODO = 78
const HUECO_NODO = 16
const MARGEN_SUPERIOR = 52
const MARGEN_INFERIOR = 24

const RELLENOS = {
  fuente: '#f4e7c8',
  proceso: '#dfeede',
  datos: '#d8e8ee',
  analisis: '#f3ded2',
  cliente: '#eae2f2'
}

function texto(valor, idioma) {
  if (!valor) return ''
  return typeof valor === 'string' ? valor : valor[idioma] || valor.es
}

function partir(cadena, limite) {
  const palabras = cadena.split(' ')
  const lineas = []
  let actual = ''

  for (const palabra of palabras) {
    const tentativa = actual ? `${actual} ${palabra}` : palabra
    if (tentativa.length > limite && actual) {
      lineas.push(actual)
      actual = palabra
    } else {
      actual = tentativa
    }
  }

  if (actual) lineas.push(actual)
  return lineas.slice(0, 3)
}

export default function DiagramaArquitectura({ columnas, acento }) {
  const { idioma } = useLang()

  const filasMaximas = Math.max(...columnas.map((columna) => columna.nodos.length))
  const ancho = columnas.length * ANCHO_COLUMNA + (columnas.length - 1) * HUECO_COLUMNA
  const alto = MARGEN_SUPERIOR + filasMaximas * (ALTO_NODO + HUECO_NODO) + MARGEN_INFERIOR

  const posiciones = columnas.map((columna, indiceColumna) => {
    const x = indiceColumna * (ANCHO_COLUMNA + HUECO_COLUMNA)
    const usado = columna.nodos.length * (ALTO_NODO + HUECO_NODO) - HUECO_NODO
    const disponible = alto - MARGEN_SUPERIOR - MARGEN_INFERIOR
    const inicio = MARGEN_SUPERIOR + (disponible - usado) / 2

    return {
      x,
      titulo: texto(columna.titulo, idioma),
      relleno: RELLENOS[columna.tipo] || RELLENOS.proceso,
      nodos: columna.nodos.map((nodo, indiceNodo) => ({
        y: inicio + indiceNodo * (ALTO_NODO + HUECO_NODO),
        etiqueta: texto(nodo.etiqueta, idioma),
        detalle: texto(nodo.detalle, idioma)
      }))
    }
  })

  return (
    <div className="diagrama">
      <svg viewBox={`0 0 ${ancho} ${alto}`} width={ancho} height={alto} role="img" className="diagrama-lienzo">
        <title>{texto({ es: 'Arquitectura del proyecto', en: 'Project architecture' }, idioma)}</title>

        <g className="trazo">
          {posiciones.slice(0, -1).map((columna, indice) => {
            const siguiente = posiciones[indice + 1]
            const desde = columna.x + ANCHO_COLUMNA
            const hasta = siguiente.x
            const medio = (desde + hasta) / 2
            const y = alto / 2 + 14

            return (
              <g key={`flecha-${indice}`}>
                <path
                  d={`M${desde + 6} ${y} C${medio} ${y - 12}, ${medio} ${y + 12}, ${hasta - 14} ${y}`}
                  fill="none"
                  stroke={acento}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d={`M${hasta - 20} ${y - 6} L${hasta - 8} ${y} L${hasta - 20} ${y + 6}`}
                  fill="none"
                  stroke={acento}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )
          })}
        </g>

        {posiciones.map((columna) => (
          <g key={columna.titulo}>
            <text x={columna.x + 6} y="26" className="diagrama-titulo">
              {columna.titulo}
            </text>
            <path
              d={`M${columna.x + 4} 36 L${columna.x + ANCHO_COLUMNA - 18} 34`}
              stroke={acento}
              strokeWidth="2.4"
              strokeLinecap="round"
              className="trazo"
            />

            {columna.nodos.map((nodo) => {
              const lineas = partir(nodo.detalle, 30)
              return (
                <g key={nodo.etiqueta} className="trazo">
                  <rect
                    x={columna.x}
                    y={nodo.y}
                    width={ANCHO_COLUMNA - 14}
                    height={ALTO_NODO}
                    rx="14"
                    fill={columna.relleno}
                    stroke="var(--color-tinta)"
                    strokeWidth="2.2"
                  />
                  <text x={columna.x + 16} y={nodo.y + 28} className="diagrama-etiqueta">
                    {partir(nodo.etiqueta, 24)[0]}
                  </text>
                  {lineas.map((linea, indice) => (
                    <text key={linea} x={columna.x + 16} y={nodo.y + 48 + indice * 15} className="diagrama-detalle">
                      {linea}
                    </text>
                  ))}
                </g>
              )
            })}
          </g>
        ))}
      </svg>
    </div>
  )
}
