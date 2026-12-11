import { useSyncExternalStore } from 'react'

// Estado compartido del vídeo de portada: sonido y pausa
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
