import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'

const iniciales = (texto) =>
  texto
    .split(/[\s·]+/)
    .filter((p) => /^\p{L}/u.test(p))
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

// Mensajes tipo chat que aparecen uno tras otro sobre el vídeo
export default function Notificaciones() {
  const { t } = useLang()
  const lista = t.estudio.notificaciones
  const [actual, setActual] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActual((n) => (n + 1) % lista.length), 3600)
    return () => clearInterval(id)
  }, [lista.length])

  return (
    <div className="avisos" aria-live="off">
      {lista.map((aviso, i) => (
        <div key={aviso.texto} className={`aviso${i === actual ? ' aviso-activo' : ''}`} aria-hidden={i !== actual}>
          <span className="aviso-avatar" aria-hidden="true">
            {iniciales(aviso.quien)}
          </span>
          <span className="aviso-cuerpo">
            <span className="aviso-cabecera">
              <span>{aviso.quien}</span>
              <span>{aviso.hora}</span>
            </span>
            <span className="aviso-texto">{aviso.texto}</span>
          </span>
        </div>
      ))}
    </div>
  )
}
