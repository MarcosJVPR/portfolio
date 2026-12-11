import { useEffect, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const MOVIMIENTO = '(prefers-reduced-motion: no-preference)'

const usarEfecto = typeof window === 'undefined' ? useEffect : useLayoutEffect

// Animaciones de una sección. Solo corren si el usuario no pide menos
// movimiento; al desmontar se revierte todo.
export function useAnimacion(ref, montar, deps = []) {
  usarEfecto(() => {
    if (!ref.current || import.meta.env.MODE === 'test') return undefined
    const mm = gsap.matchMedia()
    mm.add(MOVIMIENTO, () => montar(ref.current))
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export function desplazarA(destino) {
  if (window.__lenis) window.__lenis.scrollTo(destino, { offset: 0 })
  else if (typeof destino === 'number') window.scrollTo({ top: destino, behavior: 'smooth' })
  else document.querySelector(destino)?.scrollIntoView({ behavior: 'smooth' })
}
