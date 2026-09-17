import { useCallback, useRef, useState } from 'react'

const UMBRAL = 4

export function useArrastrable() {
  const [desplazos, setDesplazos] = useState({})
  const arrastre = useRef(null)
  const guardados = useRef({})

  const pintar = useCallback(() => {
    const activo = arrastre.current
    if (!activo) return
    activo.cuadro = 0
    activo.nodo.style.translate = `${activo.x}px ${activo.y}px`
  }, [])

  const soltar = useCallback((evento) => {
    const activo = arrastre.current
    if (evento.currentTarget.hasPointerCapture(evento.pointerId)) {
      evento.currentTarget.releasePointerCapture(evento.pointerId)
    }
    evento.currentTarget.classList.remove('arrastrando')
    if (!activo) return
    if (activo.cuadro) window.cancelAnimationFrame(activo.cuadro)
    const { clave, nodo, x, y, baseX, baseY } = activo
    arrastre.current = null

    const recorrido = Math.abs(x - baseX) + Math.abs(y - baseY)
    if (recorrido < UMBRAL) {
      nodo.style.translate = baseX || baseY ? `${baseX}px ${baseY}px` : ''
      return
    }

    guardados.current[clave] = { x, y }
    setDesplazos((previos) => ({ ...previos, [clave]: { x, y } }))
  }, [])

  const manejadores = useCallback(
    (clave, ignorar) => ({
      onPointerDown: (evento) => {
        if (ignorar && evento.target.closest(ignorar)) return
        const nodo = evento.currentTarget
        nodo.setPointerCapture(evento.pointerId)
        nodo.classList.add('arrastrando')
        const previo = guardados.current[clave] || { x: 0, y: 0 }
        arrastre.current = {
          clave,
          nodo,
          inicioX: evento.clientX,
          inicioY: evento.clientY,
          baseX: previo.x,
          baseY: previo.y,
          x: previo.x,
          y: previo.y,
          cuadro: 0
        }
        nodo.style.translate = `${previo.x}px ${previo.y}px`
      },
      onPointerMove: (evento) => {
        const activo = arrastre.current
        if (!activo || activo.clave !== clave) return
        activo.x = activo.baseX + (evento.clientX - activo.inicioX)
        activo.y = activo.baseY + (evento.clientY - activo.inicioY)
        if (!activo.cuadro) activo.cuadro = window.requestAnimationFrame(pintar)
      },
      onPointerUp: soltar,
      onPointerCancel: soltar
    }),
    [pintar, soltar]
  )

  const estilo = useCallback(
    (clave) => {
      const movido = desplazos[clave]
      return movido ? { translate: `${movido.x}px ${movido.y}px` } : undefined
    },
    [desplazos]
  )

  const movido = useCallback((clave) => Boolean(desplazos[clave]), [desplazos])

  return { manejadores, estilo, movido }
}