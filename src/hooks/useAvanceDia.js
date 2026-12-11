import { useEffect } from 'react'

// Recorrido del día según el scroll:
// 0 noche · 0.25 amanecer · 0.5 mediodía · 0.8 atardecer · 1 noche
const PARADAS = [
  { en: 0, noche: 1, calido: 0, dia: 0 },
  { en: 0.12, noche: 0.85, calido: 0.15, dia: 0 },
  { en: 0.25, noche: 0.1, calido: 0.9, dia: 0.2 },
  { en: 0.5, noche: 0, calido: 0, dia: 1 },
  { en: 0.72, noche: 0, calido: 0.25, dia: 0.75 },
  { en: 0.85, noche: 0.25, calido: 1, dia: 0 },
  { en: 1, noche: 1, calido: 0.1, dia: 0 }
]

// Estado fijo y legible cuando el usuario pide menos movimiento
export const DIA_QUIETO = 0.5

const mezclar = (a, b, t) => a + (b - a) * t

export function pesosDelDia(avance) {
  const p = Math.min(1, Math.max(0, avance))
  let i = 0
  while (i < PARADAS.length - 2 && p > PARADAS[i + 1].en) i += 1
  const desde = PARADAS[i]
  const hasta = PARADAS[i + 1]
  const t = (p - desde.en) / (hasta.en - desde.en || 1)
  return {
    noche: mezclar(desde.noche, hasta.noche, t),
    calido: mezclar(desde.calido, hasta.calido, t),
    dia: mezclar(desde.dia, hasta.dia, t),
    // El sol sale por la izquierda, culmina a mitad de página y se pone a la derecha
    solX: 8 + p * 84,
    solY: 92 - Math.sin(Math.PI * Math.min(1, Math.max(0, (p - 0.15) / 0.7))) * 78
  }
}

// Escribe las variables CSS en <html>; no provoca renders de React
export function aplicarDia(avance, raiz = document.documentElement) {
  const pesos = pesosDelDia(avance)
  raiz.style.setProperty('--dia', avance.toFixed(4))
  raiz.style.setProperty('--peso-noche', pesos.noche.toFixed(3))
  raiz.style.setProperty('--peso-calido', pesos.calido.toFixed(3))
  raiz.style.setProperty('--peso-dia', pesos.dia.toFixed(3))
  raiz.style.setProperty('--sol-x', `${pesos.solX.toFixed(2)}%`)
  raiz.style.setProperty('--sol-y', `${pesos.solY.toFixed(2)}%`)
  raiz.dataset.fase = pesos.noche > 0.5 ? 'noche' : 'dia'
}

function avanceActual() {
  const recorrido = document.documentElement.scrollHeight - window.innerHeight
  return recorrido > 0 ? window.scrollY / recorrido : 0
}

// Avance del día ligado al scroll. Con movimiento reducido el cielo se queda
// quieto en pleno día. Si GSAP ya gestiona el scroll, llama a aplicarDia desde
// su ScrollTrigger y pasa `manual: true`.
export function useAvanceDia({ reducido, manual = false }) {
  useEffect(() => {
    if (reducido) {
      aplicarDia(DIA_QUIETO)
      return undefined
    }
    if (manual) return undefined

    let marco = 0
    const alDesplazar = () => {
      cancelAnimationFrame(marco)
      marco = requestAnimationFrame(() => aplicarDia(avanceActual()))
    }
    alDesplazar()
    window.addEventListener('scroll', alDesplazar, { passive: true })
    window.addEventListener('resize', alDesplazar)
    return () => {
      cancelAnimationFrame(marco)
      window.removeEventListener('scroll', alDesplazar)
      window.removeEventListener('resize', alDesplazar)
    }
  }, [reducido, manual])
}
