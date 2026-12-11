import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

const CLAVE = 'marcos-intro-vista'

// Pantalla de entrada: una trama de puntos se llena mientras carga y deja
// paso al botón de entrar, con o sin sonido. Se salta con Escape o el enlace.
export default function Intro({ alEntrar }) {
  const { t } = useLang()
  const reducido = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(CLAVE) && !/bot|crawler|spider|lighthouse/i.test(navigator.userAgent)
    } catch {
      return false
    }
  })
  const [avance, setAvance] = useState(0)
  const [saliendo, setSaliendo] = useState(false)
  const lienzo = useRef(null)

  useEffect(() => {
    if (!visible) return undefined
    document.documentElement.classList.add('intro-abierta')
    window.__lenis?.stop()
    let inicio = performance.now()
    let marco = 0
    const duracion = reducido ? 0 : 1600
    const paso = (ahora) => {
      const p = duracion ? Math.min(1, (ahora - inicio) / duracion) : 1
      setAvance(p)
      if (p < 1) marco = requestAnimationFrame(paso)
    }
    marco = requestAnimationFrame(paso)
    const alTeclear = (e) => e.key === 'Escape' && cerrar(false)
    window.addEventListener('keydown', alTeclear)
    return () => {
      cancelAnimationFrame(marco)
      window.removeEventListener('keydown', alTeclear)
      document.documentElement.classList.remove('intro-abierta')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, reducido])

  // Trama de puntos estilo pantalla LED
  useEffect(() => {
    const c = lienzo.current
    if (!c) return
    const ctx = c.getContext?.('2d')
    if (!ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    c.width = c.clientWidth * dpr
    c.height = c.clientHeight * dpr
    const celda = 10 * dpr
    ctx.clearRect(0, 0, c.width, c.height)
    for (let y = 0; y < c.height; y += celda) {
      for (let x = 0; x < c.width; x += celda) {
        const ruido = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1
        const encendido = ruido < avance * 1.15 - 0.1
        ctx.fillStyle = encendido ? 'rgba(242,240,234,0.55)' : 'rgba(242,240,234,0.07)'
        ctx.beginPath()
        ctx.arc(x + celda / 2, y + celda / 2, celda * (encendido ? 0.26 : 0.16), 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }, [avance])

  function cerrar(conSonido) {
    try {
      sessionStorage.setItem(CLAVE, '1')
    } catch {
      /* modo privado */
    }
    setSaliendo(true)
    alEntrar?.(conSonido)
    window.__lenis?.start()
    setTimeout(() => setVisible(false), reducido ? 0 : 700)
  }

  if (!visible) return null
  const listo = avance >= 1

  return (
    <div className={`intro${saliendo ? ' intro-saliendo' : ''}`} role="dialog" aria-modal="true" aria-label={t.estudio.entrar}>
      <canvas ref={lienzo} className="intro-trama" aria-hidden="true" />
      <p className="intro-lema">{t.estudio.lema}</p>
      <div className="intro-centro">
        {listo ? (
          <>
            <button type="button" className="intro-boton" onClick={() => cerrar(true)} autoFocus>
              <span className="intro-boton-texto">{t.estudio.entrar}</span>
              <span className="intro-boton-nota">{t.estudio.conSonido}</span>
              <span className="intro-ondas" aria-hidden="true">
                <i /> <i /> <i />
              </span>
            </button>
            <button type="button" className="intro-sin" onClick={() => cerrar(false)}>
              {t.estudio.sinSonido}
            </button>
          </>
        ) : (
          <span className="intro-carga">
            {t.estudio.cargando} {Math.round(avance * 100)}%
          </span>
        )}
      </div>
      <button type="button" className="intro-saltar" onClick={() => cerrar(false)}>
        {t.estudio.saltar}
      </button>
      <p className="intro-marca" aria-hidden="true">
        marcos<span>*</span>pérez
      </p>
    </div>
  )
}
