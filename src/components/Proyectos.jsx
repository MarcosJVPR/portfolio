import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { proyectos } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { useAnimacion, gsap, desplazarA } from '../estudio/motor'

function Tarjeta({ proyecto, indice }) {
  const { t, idioma, ruta } = useLang()
  const contenido = proyecto[idioma]

  return (
    <article className="carta" data-carta>
      <a href={proyecto.url} target="_blank" rel="noreferrer" className="carta-imagen" aria-label={`${proyecto.nombre}: ${t.proyectos.verSitio}`}>
        <img src={proyecto.imagen} alt={proyecto.nombre} width="1280" height="800" loading={indice ? 'lazy' : 'eager'} decoding="async" />
      </a>
      <div className="carta-texto">
        <span className="carta-dominio">{new URL(proyecto.url).hostname.replace(/^www\./, '')}</span>
        <h3>
          <a href={proyecto.url} target="_blank" rel="noreferrer">
            {proyecto.nombre}
          </a>
        </h3>
        <p>{contenido.tagline}</p>
        <div className="carta-enlaces">
          <Link to={ruta(`/proyectos/${proyecto.slug}`)}>{t.proyectos.verDetalle}</Link>
          {proyecto.repo && (
            <a href={proyecto.repo} target="_blank" rel="noreferrer">
              {t.proyectos.verCodigo}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

// Carrusel: la sección se queda fija y las cartas pasan en horizontal
export default function Proyectos() {
  const { t } = useLang()
  const raiz = useRef(null)

  useAnimacion(raiz, (el) => {
    const pista = el.querySelector('.carrusel-pista')
    const recorrido = () => pista.scrollWidth - window.innerWidth
    gsap.to(pista, {
      x: () => -recorrido(),
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: () => `+=${recorrido()}`,
        pin: el.querySelector('.carrusel-fijo'),
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        invalidateOnRefresh: true
      }
    })
    // Cada carta se inclina un poco según lo lejos que esté del centro
    const cartas = [...el.querySelectorAll('[data-carta]')]
    const inclinar = () => {
      const centro = window.innerWidth / 2
      cartas.forEach((carta) => {
        const caja = carta.getBoundingClientRect()
        const distancia = (caja.left + caja.width / 2 - centro) / centro
        gsap.set(carta, { rotate: distancia * 3, y: Math.abs(distancia) * 18 })
      })
    }
    gsap.ticker.add(inclinar)
    return () => gsap.ticker.remove(inclinar)
  })

  // Atrás / Seguir mueven el scroll una carta
  const mover = (sentido) => {
    const carta = raiz.current?.querySelector('[data-carta]')
    if (!carta) return
    desplazarA(window.scrollY + sentido * (carta.offsetWidth + 32))
  }

  return (
    <section id="proyectos" ref={raiz} className="carrusel" aria-labelledby="proyectos-titulo">
      <div className="carrusel-fijo">
        <header className="carrusel-cabecera">
          <h2 id="proyectos-titulo">{t.proyectos.titulo}</h2>
          <p>{t.proyectos.entrada}</p>
        </header>
        <div className="carrusel-pista">
          {proyectos.map((proyecto, indice) => (
            <Tarjeta key={proyecto.id} proyecto={proyecto} indice={indice} />
          ))}
        </div>
        <div className="carrusel-botones">
          <button type="button" onClick={() => mover(-1)}>
            {t.estudio.atras}
          </button>
          <button type="button" className="activo" onClick={() => mover(1)}>
            {t.estudio.seguir}
          </button>
        </div>
      </div>
    </section>
  )
}
