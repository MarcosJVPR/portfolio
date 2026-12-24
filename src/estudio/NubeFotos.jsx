import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useAnimacion, ScrollTrigger, gsap } from './motor'

// Imágenes que flotan en 3D alrededor de la frase. Lista explícita para evitar
// duplicados y repartir los proyectos.
const FOTOS = [
  '/projects/iaranavi-tepuy.webp',
  '/projects/lente.webp',
  '/nube/iaranavi-perfil.webp',
  '/nube/iaranavi-piedra.webp',
  '/projects/travel.webp',
  '/nube/iaranavi-ella.webp',
  '/projects/zolarium-app.webp',
  '/projects/iaranavi-tepuy-3.webp',
  '/nube/iaranavi-sello.webp',
  '/projects/zolarium-app-2.webp',
  '/projects/lente-1.webp',
  '/nube/iaranavi-cuarzo.webp',
  '/projects/travel-1.webp',
  '/projects/iaranavi-tepuy-1.webp',
  '/nube/iaranavi-atta.webp',
  '/projects/zolarium-app-3.webp',
  '/projects/copilot.webp',
  '/nube/iaranavi-humo.webp',
  '/projects/lente-2.webp',
  '/projects/iaranavi-tepuy-2.webp',
  '/nube/iaranavi-valle.webp',
  '/projects/zolarium-app-1.webp',
  '/projects/travel-3.webp',
  '/nube/iaranavi-pareja.webp'
]

const RECORRIDO = 3400 // px de profundidad que avanza la cámara
const CERCA = 260 // a partir de aquí la foto se desvanece antes de tocar la cámara

function crearSitios(n) {
  let s = 11
  const azar = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: n }, (_, i) => {
    const angulo = i * 2.4 + azar() * 0.6 // reparto en espiral alrededor del centro
    const radio = 22 + azar() * 16
    return {
      x: Math.cos(angulo) * radio * 1.25,
      y: Math.sin(angulo) * radio,
      z: -200 - (i / n) * RECORRIDO - azar() * 200,
      giro: (azar() - 0.5) * 14,
      ancho: 12 + azar() * 8
    }
  })
}

const SITIOS = crearSitios(FOTOS.length)

function estilo(sitio, avance) {
  const z = sitio.z + avance * RECORRIDO
  let opacidad = 1
  if (z > CERCA) opacidad = Math.max(0, 1 - (z - CERCA) / 220)
  else if (z < -2600) opacidad = Math.max(0, 1 - (-2600 - z) / 900)
  return {
    transform: `translate3d(calc(-50% + ${sitio.x}vw), calc(-50% + ${sitio.y}vh), ${Math.min(z, CERCA + 220)}px) rotate(${sitio.giro}deg)`,
    opacity: opacidad,
    visibility: opacidad < 0.01 ? 'hidden' : 'visible'
  }
}

export default function NubeFotos() {
  const { t } = useLang()
  const raiz = useRef(null)

  useAnimacion(raiz, (el) => {
    const fotos = [...el.querySelectorAll('.nube-foto')]
    const cursiva = el.querySelector('.nube-cursiva')
    const pintar = (avance) => {
      fotos.forEach((foto, i) => Object.assign(foto.style, estilo(SITIOS[i], avance)))
      gsap.set(cursiva, { opacity: Math.min(1, Math.max(0, (avance - 0.12) * 6)), x: (1 - Math.min(1, avance * 5)) * -24 })
    }
    pintar(0)
    const disparador = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => pintar(progress)
    })
    return () => disparador.kill()
  })

  return (
    <section className="nube" ref={raiz} aria-labelledby="nube-frase">
      <div className="nube-fija">
        <div className="nube-camara">
          {FOTOS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              width="400"
              height="300"
              loading="lazy"
              decoding="async"
              className="nube-foto"
              style={{ width: `${SITIOS[i].ancho}vw`, ...estilo(SITIOS[i], 0.5) }}
            />
          ))}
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
