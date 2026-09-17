import { useEffect, useState } from 'react'

function medir(consulta) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia(consulta).matches
}

export function useConsulta(consulta) {
  const [coincide, setCoincide] = useState(() => medir(consulta))

  useEffect(() => {
    const medio = window.matchMedia(consulta)
    setCoincide(medio.matches)
    const alCambiar = (evento) => setCoincide(evento.matches)
    medio.addEventListener('change', alCambiar)
    return () => medio.removeEventListener('change', alCambiar)
  }, [consulta])

  return coincide
}