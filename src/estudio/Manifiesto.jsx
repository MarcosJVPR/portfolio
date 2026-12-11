import { Fragment, useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useAnimacion, ScrollTrigger } from './motor'

// Trozos entre asteriscos van en cursiva
function Palabras({ trozos }) {
  return trozos.map((trozo, i) => {
    const cursiva = trozo.startsWith('*') && trozo.endsWith('*')
    const texto = cursiva ? trozo.slice(1, -1) : trozo
    return (
      <Fragment key={i}>
        {texto.split(/(\s+)/).map((palabra, j) =>
          /^\s+$/.test(palabra) || !palabra ? (
            palabra
          ) : (
            <span key={j} className={`pixel${cursiva ? ' cursiva' : ''}`} data-palabra>
              {palabra}
            </span>
          )
        )}
      </Fragment>
    )
  })
}

// Texto largo que se revela palabra a palabra, de píxeles a nítido
export default function Manifiesto() {
  const { t } = useLang()
  const raiz = useRef(null)

  useAnimacion(raiz, (el) => {
    const palabras = [...el.querySelectorAll('[data-palabra]')]
    palabras.forEach((p) => p.classList.add('pixelada'))
    const disparador = ScrollTrigger.create({
      trigger: el,
      start: 'top 75%',
      end: 'bottom 60%',
      scrub: true,
      onUpdate: ({ progress }) => {
        const hasta = Math.round(progress * palabras.length)
        palabras.forEach((p, i) => p.classList.toggle('pixelada', i >= hasta))
      }
    })
    return () => {
      disparador.kill()
      palabras.forEach((p) => p.classList.remove('pixelada'))
    }
  })

  return (
    <section id="sobre" ref={raiz} className="manifiesto">
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
        <filter id="pixelar" x="0" y="0">
          <feFlood x="2" y="2" height="2" width="2" />
          <feComposite width="6" height="6" />
          <feTile result="rejilla" />
          <feComposite in="SourceGraphic" in2="rejilla" operator="in" />
          <feMorphology operator="dilate" radius="3" />
        </filter>
      </svg>
      <div className="manifiesto-texto">
        {t.estudio.manifiesto.map((parrafo, i) =>
          i === 0 ? (
            <h2 key={i}>
              <Palabras trozos={parrafo} />
            </h2>
          ) : (
            <p key={i}>
              <Palabras trozos={parrafo} />
            </p>
          )
        )}
      </div>
    </section>
  )
}
