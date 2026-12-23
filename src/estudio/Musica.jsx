import { useEffect } from 'react'
import { medios } from '../data/medios'
import { cambiarMedio, useMedio } from './medioEstado'

// El volumen de fondo ya va en el fichero: el iPhone no deja cambiarlo aquí
const FUNDIDO = 600 // ms que tarda en subir o bajar del todo

// Un solo reproductor para toda la visita: al volver a la portada, la canción
// sigue por donde iba. No se descarga hasta que alguien activa el sonido.
let audio = null
let nivel = 0 // se lleva aparte: en iPhone audio.volume siempre vale 1
let marco = 0

function reproductor() {
  if (!audio) {
    audio = new Audio(medios.musica)
    audio.loop = true
    audio.volume = 0
  }
  return audio
}

function fundir(destino, alAcabar) {
  cancelAnimationFrame(marco)
  let antes = performance.now()
  const paso = (ahora) => {
    const salto = Math.max(0, ahora - antes) / FUNDIDO
    antes = ahora
    const falta = destino - nivel
    const llega = Math.abs(falta) <= salto
    nivel = llega ? destino : nivel + Math.sign(falta) * salto
    audio.volume = nivel
    if (llega) alAcabar?.()
    else marco = requestAnimationFrame(paso)
  }
  marco = requestAnimationFrame(paso)
}

function sonar() {
  const a = reproductor()
  Promise.resolve(a.play()).then(
    () => fundir(1),
    // AbortError: la pausaron antes de arrancar. Lo demás (bloqueo del
    // navegador, fichero que falta) deja el botón en silencio.
    (error) => error?.name !== 'AbortError' && cambiarMedio({ sonido: false })
  )
}

function callar() {
  cancelAnimationFrame(marco)
  if (!audio) return
  audio.pause()
  nivel = 0
  audio.volume = 0
}

// Música de la portada. La mandan los botones de sonido y pausa.
export default function Musica() {
  const { sonido, pausado } = useMedio()
  const suena = sonido && !pausado

  useEffect(() => {
    if (!suena) {
      if (audio && !audio.paused) fundir(0, callar)
      return undefined
    }
    // En otra pestaña o con el móvil bloqueado, se calla
    const alCambiar = () => (document.hidden ? callar() : sonar())
    sonar()
    document.addEventListener('visibilitychange', alCambiar)
    return () => document.removeEventListener('visibilitychange', alCambiar)
  }, [suena])

  // Fuera de la portada no hay mando para silenciarla
  useEffect(() => callar, [])

  return null
}
