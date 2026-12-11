import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useAvanceDia, aplicarDia } from '../hooks/useAvanceDia'
import { proyectos } from '../data/projects'

const EDIFICIOS_POR_BARRIO = 3

// Generador pseudoaleatorio con semilla: la silueta es siempre la misma
function semilla(n) {
  let s = n * 9301 + 49297
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function crearBarrios(cantidad) {
  const azar = semilla(7)
  const ancho = 1200 / (cantidad * EDIFICIOS_POR_BARRIO)
  const barrios = []
  for (let b = 0; b < cantidad; b += 1) {
    const edificios = []
    for (let e = 0; e < EDIFICIOS_POR_BARRIO; e += 1) {
      const x = (b * EDIFICIOS_POR_BARRIO + e) * ancho
      const alto = 70 + azar() * 110
      const w = ancho * (0.7 + azar() * 0.28)
      const ventanas = []
      for (let fila = 14; fila < alto - 10; fila += 16) {
        for (let col = 8; col < w - 8; col += 13) {
          if (azar() > 0.35) ventanas.push({ x: x + col, y: 200 - alto + fila, retraso: Math.round(azar() * 600) })
        }
      }
      edificios.push({ x, y: 200 - alto, w, alto, ventanas })
    }
    barrios.push(edificios)
  }
  return barrios
}

// Cada proyecto que aparece en pantalla enciende un barrio de la ciudad
function useBarriosEncendidos(reducido) {
  const [encendidos, setEncendidos] = useState(() => new Set())

  useEffect(() => {
    const marcas = document.querySelectorAll('[data-ciudad]')
    if (reducido || !('IntersectionObserver' in window)) {
      setEncendidos(new Set(proyectos.map((_, i) => i)))
      return undefined
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        setEncendidos((previo) => {
          const siguiente = new Set(previo)
          for (const entrada of entradas) {
            const indice = Number(entrada.target.dataset.ciudad)
            // Se encienden al llegar y se apagan si vuelves hacia arriba
            if (entrada.isIntersecting) siguiente.add(indice)
            else if (entrada.boundingClientRect.top > 0) siguiente.delete(indice)
          }
          return siguiente
        })
      },
      { rootMargin: '0px 0px -35% 0px' }
    )
    marcas.forEach((marca) => observador.observe(marca))
    return () => observador.disconnect()
  }, [reducido])

  return encendidos
}

// Lenis + GSAP ScrollTrigger solo si el usuario no pide menos movimiento.
// Si fallan al cargar, el hook nativo sigue moviendo el cielo.
function useMotorScroll(reducido) {
  const [activo, setActivo] = useState(false)

  useEffect(() => {
    if (reducido || import.meta.env.MODE === 'test') return undefined
    let cancelado = false
    let limpiar = () => {}

    Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (cancelado) return
        gsap.registerPlugin(ScrollTrigger)

        const lenis = new Lenis({ anchors: { offset: -96 }, lerp: 0.1 })
        lenis.on('scroll', ScrollTrigger.update)
        const latido = (tiempo) => lenis.raf(tiempo * 1000)
        gsap.ticker.add(latido)
        gsap.ticker.lagSmoothing(0)

        const recorrido = ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (yo) => aplicarDia(yo.progress)
        })
        aplicarDia(recorrido.progress)

        // La página crece al cargar imágenes y rutas: recalcula el final
        let espera = 0
        const tamano = new ResizeObserver(() => {
          clearTimeout(espera)
          espera = setTimeout(() => ScrollTrigger.refresh(), 150)
        })
        tamano.observe(document.body)

        window.__lenis = lenis
        setActivo(true)
        limpiar = () => {
          clearTimeout(espera)
          tamano.disconnect()
          recorrido.kill()
          gsap.ticker.remove(latido)
          lenis.destroy()
          delete window.__lenis
        }
      })
      .catch(() => setActivo(false))

    return () => {
      cancelado = true
      limpiar()
      setActivo(false)
    }
  }, [reducido])

  return activo
}

export default function Cielo() {
  const reducido = useReducedMotion()
  const motor = useMotorScroll(reducido)
  useAvanceDia({ reducido, manual: motor })
  const encendidos = useBarriosEncendidos(reducido)
  const barrios = useMemo(() => crearBarrios(proyectos.length), [])

  useEffect(() => {
    document.documentElement.classList.add('con-cielo')
    return () => document.documentElement.classList.remove('con-cielo')
  }, [])

  return (
    <div className="cielo" aria-hidden="true">
      <div className="cielo-capa cielo-noche" />
      <div className="cielo-capa cielo-calido" />
      <div className="cielo-capa cielo-dia" />
      <div className="cielo-estrellas" />
      <div className="cielo-astro" />

      <svg className="ciudad" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice">
        {barrios.map((edificios, indice) => (
          <g key={indice} className={`barrio${encendidos.has(indice) ? ' encendido' : ''}`}>
            {edificios.map((edificio) => (
              <g key={edificio.x}>
                <rect className="edificio" x={edificio.x} y={edificio.y} width={edificio.w} height={edificio.alto} />
                {edificio.ventanas.map((ventana) => (
                  <rect
                    key={`${ventana.x}-${ventana.y}`}
                    className="ventana"
                    x={ventana.x}
                    y={ventana.y}
                    width="6"
                    height="8"
                    style={{ transitionDelay: `${ventana.retraso}ms` }}
                  />
                ))}
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}
