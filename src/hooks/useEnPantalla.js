import { useEffect, useRef, useState } from 'react'

export function useEnPantalla() {
  const contenedor = useRef(null)
  const [activo, setActivo] = useState(true)

  useEffect(() => {
    const nodo = contenedor.current
    if (!nodo) return

    let visible = true
    let pestana = document.visibilityState !== 'hidden'
    const refrescar = () => setActivo(visible && pestana)

    const alCambiarPestana = () => {
      pestana = document.visibilityState !== 'hidden'
      refrescar()
    }

    document.addEventListener('visibilitychange', alCambiarPestana)

    if (!('IntersectionObserver' in window)) {
      return () => document.removeEventListener('visibilitychange', alCambiarPestana)
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        visible = entradas.some((entrada) => entrada.isIntersecting)
        refrescar()
      },
      { threshold: 0 }
    )

    observador.observe(nodo)

    return () => {
      observador.disconnect()
      document.removeEventListener('visibilitychange', alCambiarPestana)
    }
  }, [])

  return [contenedor, activo]
}
