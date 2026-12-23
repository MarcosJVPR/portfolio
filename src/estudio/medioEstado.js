import { useSyncExternalStore } from 'react'

// Estado compartido de la portada: sonido (música) y pausa (música y vídeo)
let estado = { sonido: false, pausado: false }
const oyentes = new Set()

export function cambiarMedio(parcial) {
  estado = { ...estado, ...parcial }
  oyentes.forEach((oyente) => oyente())
}

export function useMedio() {
  return useSyncExternalStore(
    (oyente) => {
      oyentes.add(oyente)
      return () => oyentes.delete(oyente)
    },
    () => estado,
    () => estado
  )
}
