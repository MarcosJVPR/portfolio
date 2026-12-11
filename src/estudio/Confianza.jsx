import { useLang } from '../i18n/LanguageContext'
import { proyectos } from '../data/projects'
import { testimonios } from '../data/testimonios'

const STACK = [...new Set(proyectos.flatMap((p) => p.stack || []))]

// Empresas y tecnología en una cinta infinita, y testimonios debajo
export default function Confianza() {
  const { t, idioma } = useLang()
  const empresas = t.trayectoria.puestos.map((p) => p.empresa)
  const cinta = [...empresas, ...STACK]
  const lista = testimonios.length ? testimonios : import.meta.env.DEV ? [null, null, null] : []

  return (
    <section id="trayectoria" className="confianza" aria-labelledby="confianza-titulo">
      <h2 id="confianza-titulo" className="titular-estudio">
        {t.estudio.confianza.antes}
        <br />
        <em>{t.estudio.confianza.cursiva}</em> {t.estudio.confianza.despues}
      </h2>

      <div className="cinta" aria-label={t.trayectoria.titulo}>
        <ul className="cinta-pista">
          {[...cinta, ...cinta].map((nombre, i) => (
            <li key={i} aria-hidden={i >= cinta.length}>
              {nombre}
            </li>
          ))}
        </ul>
      </div>

      <ol className="puestos">
        {t.trayectoria.puestos.map((puesto) => (
          <li key={puesto.empresa}>
            <span className="puesto-empresa">{puesto.empresa}</span>
            <span>{puesto.puesto}</span>
            <span className="puesto-periodo">{puesto.periodo}</span>
          </li>
        ))}
      </ol>

      {lista.length > 0 && (
        <div className="testimonios">
          {lista.map((item, i) => (
            <figure key={i} className={`testimonio${item ? '' : ' pendiente'}`}>
              <blockquote>{item ? item[idioma] : t.estudio.testimonioPendiente}</blockquote>
              {item && (
                <figcaption>
                  <strong>{item.nombre}</strong> {item.cargo}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
