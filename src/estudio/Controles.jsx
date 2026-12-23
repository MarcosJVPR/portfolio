import { useLang } from '../i18n/LanguageContext'
import { cambiarMedio, useMedio } from './medioEstado'

// Mando fijo abajo a la derecha: sonido, y pausa de la música y el vídeo
export default function Controles() {
  const { t } = useLang()
  const { sonido, pausado } = useMedio()
  const c = t.estudio.controles

  return (
    <div className="mando">
      <button type="button" aria-label={sonido ? c.silencio : c.sonido} aria-pressed={sonido} onClick={() => cambiarMedio({ sonido: !sonido })}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
          {sonido ? <path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" strokeWidth="2" fill="none" /> : <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" />}
        </svg>
      </button>
      <button type="button" aria-label={pausado ? c.reproducir : c.pausar} onClick={() => cambiarMedio({ pausado: !pausado })} className="mando-principal">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {pausado ? <path d="M8 5l11 7-11 7z" fill="currentColor" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />}
        </svg>
      </button>
    </div>
  )
}
