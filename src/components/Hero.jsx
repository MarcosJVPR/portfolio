import { Suspense, lazy, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useEscenaActiva } from '../hooks/useEscenaActiva'
import { useConsulta } from '../hooks/useConsulta'
import { useArrastrable } from '../hooks/useArrastrable'
import { encenderPulso, apagarPulso } from '../estado/pulso'
import Monedas from './Monedas'
import SelloGiratorio from './SelloGiratorio'
import { medios } from '../data/medios'
import { useReducedMotion } from '../hooks/useReducedMotion'

const cargarEscena = () => import('./Scene')
const Scene = lazy(cargarEscena)

function Burbujas({ marcadores }) {
  const { manejadores, estilo, movido } = useArrastrable()

  return (
    <ul className="hero-burbujas">
      {marcadores.map((marcador, indice) => (
        <li
          key={marcador.texto}
          className={`hero-marcador hero-burbuja${movido(indice) ? ' desplazado' : ''}`}
          style={estilo(indice)}
          onPointerEnter={() => encenderPulso(indice)}
          onPointerLeave={apagarPulso}
          {...manejadores(indice)}
        >
          <span className="hero-marcador-cifra">{marcador.cifra}</span>
          <span className="hero-marcador-texto">{marcador.texto}</span>
        </li>
      ))}
    </ul>
  )
}

// Vídeo de fondo. Si aún no existe el fichero o el usuario pide menos
// movimiento, se queda la imagen fija.
function VideoHero() {
  const reducido = useReducedMotion()
  const [poster, setPoster] = useState(medios.hero.poster)
  const [videoRoto, setVideoRoto] = useState(false)

  return (
    <>
      <img
        src={poster}
        onError={() => setPoster(medios.hero.posterRespaldo)}
        width="1920"
        height="1080"
        alt=""
        aria-hidden="true"
        fetchpriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!reducido && !videoRoto && (
        <video
          className="hero-video absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onError={() => setVideoRoto(true)}
        >
          <source src={medios.hero.videoWebm} type="video/webm" />
          <source src={medios.hero.video} type="video/mp4" onError={() => setVideoRoto(true)} />
        </video>
      )}
      <div className="hero-velo" aria-hidden="true" />
    </>
  )
}

export default function Hero() {
  const { t } = useLang()
  const escenaActiva = useEscenaActiva(cargarEscena)
  const haySitio = useConsulta('(min-width: 1024px)')
  const tarjeta = useArrastrable()

  return (
    <section id="inicio" className="relative flex min-h-screen flex-col justify-end overflow-hidden">
      <VideoHero />

      {escenaActiva && (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}

      <div className="luz-hero" aria-hidden="true" />
      <div className="motas" aria-hidden="true" />

      <Monedas />

      <SelloGiratorio className="hero-sello" />

      {haySitio && <Burbujas marcadores={t.hero.marcadores} />}

      <div className="envoltura hero-envoltura relative z-40 pb-14">
        <div
          className="cristal entrada hero-tarjeta inline-flex flex-col gap-3"
          style={tarjeta.estilo('tarjeta')}
          {...tarjeta.manejadores('tarjeta', 'a, button')}
        >
          <p className="hero-disponible inline-flex items-center gap-2 text-sm font-semibold">
            <span aria-hidden="true" style={{ color: 'var(--color-hoja)' }}>
              &#9679;
            </span>
            {t.hero.disponibilidad}
          </p>

          <h1 className="hero-nombre">
            {t.hero.nombre}
            <span className="hero-rol">{t.hero.rol}</span>
          </h1>

          <p className="hero-lema">{t.hero.titulo}</p>

          <p className="hero-entrada">{t.hero.entrada}</p>

          {!haySitio && (
            <ul className="hero-marcadores">
              {t.hero.marcadores.map((marcador) => (
                <li key={marcador.texto} className="hero-marcador">
                  <span className="hero-marcador-cifra">{marcador.cifra}</span>
                  <span className="hero-marcador-texto">{marcador.texto}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <a href="#proyectos" className="boton boton-solido !py-2.5 !text-sm">
              {t.hero.ctaProyectos}
            </a>
            <a href="/cv/Marcos_Perez_CV.pdf" download className="boton boton-hueco !py-2.5 !text-sm">
              {t.hero.ctaCv}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}