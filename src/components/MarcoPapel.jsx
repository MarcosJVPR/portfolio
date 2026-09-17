const ANCHO = 100
const ALTO = 100
const MARGEN = 1.2
const PASOS = 26
const TEMBLOR = 0.34

function ruido(semilla) {
  const valor = Math.sin(semilla * 127.1) * 43758.5453
  return valor - Math.floor(valor)
}

function borde(desdeX, desdeY, hastaX, hastaY, base) {
  const puntos = []

  for (let paso = 0; paso <= PASOS; paso += 1) {
    const avance = paso / PASOS
    const x = desdeX + (hastaX - desdeX) * avance
    const y = desdeY + (hastaY - desdeY) * avance
    const desvioX = (ruido(base + paso * 1.7) - 0.5) * TEMBLOR
    const desvioY = (ruido(base + paso * 3.3 + 41) - 0.5) * TEMBLOR
    puntos.push(`${(x + desvioX).toFixed(2)} ${(y + desvioY).toFixed(2)}`)
  }

  return puntos
}

const contorno = [
  ...borde(MARGEN, MARGEN, ANCHO - MARGEN, MARGEN, 3),
  ...borde(ANCHO - MARGEN, MARGEN, ANCHO - MARGEN, ALTO - MARGEN, 71),
  ...borde(ANCHO - MARGEN, ALTO - MARGEN, MARGEN, ALTO - MARGEN, 139),
  ...borde(MARGEN, ALTO - MARGEN, MARGEN, MARGEN, 211)
]

const trazado = `M${contorno.join(' L')} Z`

export default function MarcoPapel() {
  return (
    <div className="marco-papel" aria-hidden="true">
      <svg preserveAspectRatio="none" viewBox="0 0 100 100" className="h-full w-full">
        <path
          d={trazado}
          fill="none"
          stroke="var(--color-tinta)"
          strokeWidth="0.18"
          strokeLinejoin="round"
          opacity="0.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
