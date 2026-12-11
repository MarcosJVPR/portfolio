import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import SelloGiratorio from '../components/SelloGiratorio'
import { useAnimacion, gsap } from './motor'

export default function Cierre() {
  const { t } = useLang()
  const raiz = useRef(null)

  // El sello sube desde abajo y gira más rápido cuanto más rápido bajas
  useAnimacion(raiz, (el) => {
    gsap.fromTo(
      el.querySelector('.cierre-sello'),
      { yPercent: 35, rotate: -90 },
      { yPercent: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 1 } }
    )
  })

  return (
    <section id="contacto" ref={raiz} className="cierre">
      <p className="cierre-texto">{t.estudio.cierreTexto}</p>
      <h2 className="titular-estudio cierre-titular">
        {t.estudio.cierre.antes}
        <br />
        {t.estudio.cierre.medio} <em>{t.estudio.cierre.cursiva}</em>
      </h2>
      <div className="cierre-acciones">
        <a href={`mailto:${t.contacto.email}`} className="boton-estudio">
          {t.contacto.email}
        </a>
        <a href="/cv/Marcos_Perez_CV.pdf" download className="boton-estudio hueco">
          {t.hero.ctaCv}
        </a>
      </div>
      <div className="cierre-escena">
        <SelloGiratorio className="cierre-sello" />
        <img className="cierre-retrato" src="/retrato/marcos-600.webp" alt={t.hero.nombre} width="600" height="600" loading="lazy" decoding="async" />
      </div>
    </section>
  )
}
