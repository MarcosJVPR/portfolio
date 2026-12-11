import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { medios } from '../data/medios'
import { useMedio } from '../estudio/medioEstado'
import Notificaciones from '../estudio/Notificaciones'
import { useAnimacion, gsap } from '../estudio/motor'

// Vídeo a pantalla completa. Mientras falte el fichero se ve el póster.
function VideoFondo() {
  const reducido = useReducedMotion()
  const { sonido, pausado } = useMedio()
  const [poster, setPoster] = useState(medios.hero.poster)
  const [roto, setRoto] = useState(false)
  const video = useRef(null)

  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = !sonido
    if (pausado) v.pause()
    else Promise.resolve(v.play?.()).catch(() => {})
  }, [sonido, pausado])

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
        className="portada-medio"
      />
      {!reducido && !roto && (
        <video ref={video} className="portada-medio" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" poster={poster}>
          <source src={medios.hero.videoWebm} type="video/webm" />
          <source src={medios.hero.video} type="video/mp4" onError={() => setRoto(true)} />
        </video>
      )}
    </>
  )
}

export default function Hero() {
  const { t } = useLang()
  const raiz = useRef(null)

  // Al bajar, la marca gigante se encoge y el vídeo se oscurece
  useAnimacion(raiz, (el) => {
    gsap.to(el.querySelector('.portada-marca'), {
      yPercent: 40,
      scale: 0.82,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
    })
    gsap.to(el.querySelector('.portada-velo'), {
      opacity: 0.85,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
    })
  })

  return (
    <section id="inicio" ref={raiz} className="portada">
      <VideoFondo />
      <div className="portada-velo" aria-hidden="true" />

      <p className="portada-lema">{t.estudio.lema}</p>

      <Notificaciones />

      <h1 className="portada-titulo">
        <span className="portada-marca" aria-hidden="true">
          marcos<span className="asterisco">*</span>pérez
        </span>
        <span className="sr-only">
          {t.hero.nombre}, {t.hero.rol}
        </span>
      </h1>

      <div className="portada-pie">
        <span>{t.estudio.pieHero}</span>
        <ul className="hero-marcadores">
          {t.hero.marcadores.map((marcador) => (
            <li key={marcador.texto} className="hero-marcador">
              <strong>{marcador.cifra}</strong> {marcador.texto}
            </li>
          ))}
        </ul>
      </div>
      <p className="sr-only">{t.hero.entrada}</p>
    </section>
  )
}
