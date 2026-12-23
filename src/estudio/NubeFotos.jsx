import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useAnimacion, ScrollTrigger, gsap } from './motor'

// Fotos que flotan en 3D alrededor de la frase. Sustitúyelas por tu material
// cuando lo tengas.
// La lista va a mano para que no haya dos pantallas iguales ni dos seguidas
// del mismo tipo.
const FOTOS = [
  '/projects/iaranavi-web.webp',
  '/projects/lente.webp',
  '/nube/iaranavi-visor.webp',
  '/nube/iaranavi-huevo.webp',
  '/projects/travel.webp',
  '/nube/iaranavi-mujer.webp',
  '/projects/zolarium-app.webp',
  '/projects/iaranavi-web-3.webp',
  '/nube/iaranavi-luz.webp',
  '/projects/zolarium-app-2.webp',
  '/projects/lente-1.webp',
  '/nube/iaranavi-caja.webp',
  '/projects/travel-1.webp',
  '/projects/iaranavi-web-1.webp',
  '/nube/iaranavi-ciudad.webp',
  '/projects/zolarium-app-3.webp',
  '/projects/copilot.webp',
  '/nube/iaranavi-peliculas.webp',
  '/projects/lente-2.webp',
  '/projects/iaranavi-web-2.webp',
  '/nube/iaranavi-espalda.webp',
  '/projects/zolarium-app-1.webp',
  '/projects/travel-3.webp',
  '/nube/iaranavi-rio.webp'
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
