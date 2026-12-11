import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useAnimacion, gsap } from './motor'
import { proyectos } from '../data/projects'

// Fotos que flotan en 3D alrededor de la frase. Sustitúyelas por tu material
// en src/data/medios.js cuando lo tengas.
const FOTOS = proyectos
  .filter((p) => p.imagen)
  .flatMap((p) => [p.imagen, ...[1, 2, 3].map((n) => p.imagen.replace('.webp', `-${n}.webp`))])

function posiciones(n) {
  let s = 11
  const azar = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: n }, (_, i) => {
    const lado = i % 2 ? 1 : -1
    return {
      x: lado * (14 + azar() * 30),
      y: (azar() - 0.5) * 70,
      z: -i * 260 - azar() * 120,
      giro: (azar() - 0.5) * 16,
      ancho: 13 + azar() * 9
    }
  })
}

export default function NubeFotos() {
  const { t } = useLang()
  const raiz = useRef(null)
  const sitios = posiciones(FOTOS.length)
  const fondo = Math.abs(sitios[sitios.length - 1].z) + 900

  useAnimacion(raiz, (el) => {
    const linea = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 1 }
    })
    linea.fromTo(el.querySelector('.nube-escena'), { z: -400 }, { z: fondo, ease: 'none' }, 0)
    linea.fromTo(el.querySelector('.nube-cursiva'), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.15 }, 0.15)
    linea.fromTo(el.querySelector('.nube-frase'), { scale: 0.9 }, { scale: 1.08, ease: 'none' }, 0)
  })

  return (
    <section className="nube" ref={raiz} aria-labelledby="nube-frase">
      <div className="nube-fija">
        <div className="nube-camara">
          <div className="nube-escena">
            {FOTOS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                width="400"
                height="260"
                loading="lazy"
                decoding="async"
                className="nube-foto"
                style={{
                  width: `${sitios[i].ancho}vw`,
                  transform: `translate(-50%, -50%) translate3d(${sitios[i].x}vw, ${sitios[i].y}vh, ${sitios[i].z}px) rotate(${sitios[i].giro}deg)`
                }}
              />
            ))}
          </div>
        </div>
        <h2 id="nube-frase" className="nube-frase">
          {t.estudio.nube.antes}
          <br />
          <em className="nube-cursiva">{t.estudio.nube.cursiva}</em> {t.estudio.nube.despues}
        </h2>
      </div>
    </section>
  )
}
