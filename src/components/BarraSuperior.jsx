import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'

export default function BarraSuperior() {
  const { t, idioma, alternar, ruta } = useLang()
  const secciones = [
    { id: 'proyectos', texto: t.nav.proyectos },
    { id: 'trayectoria', texto: t.nav.trayectoria },
    { id: 'sobre', texto: t.nav.sobre },
    { id: 'contacto', texto: t.nav.contacto }
  ]

  return (
    <header className="barra">
      <Link to={ruta()} className="barra-marca">
        marcos<span className="asterisco">*</span>pérez
      </Link>

      <nav className="barra-nav" aria-label={t.nav.secciones}>
        {secciones.map((seccion) => (
          <Link key={seccion.id} to={ruta(`#${seccion.id}`)}>
            {seccion.texto}
          </Link>
        ))}
      </nav>

      <div className="barra-botones">
        <button type="button" onClick={alternar} aria-label={t.idioma.etiqueta} className="barra-cuadro amarillo">
          {idioma === 'es' ? 'EN' : 'ES'}
        </button>
        <a href="/cv/Marcos_Perez_CV.pdf" download aria-label={t.nav.cvEtiqueta} className="barra-cuadro">
          CV
        </a>
        <a href={`mailto:${t.contacto.email}`} aria-label={t.estudio.correo} className="barra-cuadro">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M3 6h18v12H3z M3 7l9 6 9-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </a>
      </div>
    </header>
  )
}
