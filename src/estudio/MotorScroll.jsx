import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, MOVIMIENTO } from './motor'

// Scroll suave de toda la web. Con movimiento reducido no se activa.
export default function MotorScroll() {
  useEffect(() => {
    if (import.meta.env.MODE === 'test' || !window.matchMedia(MOVIMIENTO).matches) return undefined
    const lenis = new Lenis({ lerp: 0.09, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const latido = (tiempo) => lenis.raf(tiempo * 1000)
    gsap.ticker.add(latido)
    gsap.ticker.lagSmoothing(0)
    window.__lenis = lenis

    let espera = 0
    const tamano = new ResizeObserver(() => {
      clearTimeout(espera)
      espera = setTimeout(() => ScrollTrigger.refresh(), 200)
    })
    tamano.observe(document.body)

    return () => {
      clearTimeout(espera)
      tamano.disconnect()
      gsap.ticker.remove(latido)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
  return null
}
