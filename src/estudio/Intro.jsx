import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { medios } from '../data/medios'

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
    const duracion = reducido ? 0 : 2200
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

  // Semitono: la imagen de portada convertida en puntos que se encienden
  const luces = useRef(null)
  useEffect(() => {
    if (!visible) return undefined
    let vivo = true
    const cargar = (src, respaldo) => {
      const img = new Image()
      img.onload = () => {
        if (!vivo) return
        const columnas = 140
        const filas = Math.round((columnas * window.innerHeight) / window.innerWidth)
        const lienzoMuestra = document.createElement('canvas')
        lienzoMuestra.width = columnas
        lienzoMuestra.height = filas
        const ctx = lienzoMuestra.getContext('2d')
        if (!ctx) return
        // Recorte tipo "cover"
        const escala = Math.max(columnas / img.width, filas / img.height)
        const w = img.width * escala
        const h = img.height * escala
        ctx.drawImage(img, (columnas - w) / 2, (filas - h) / 2, w, h)
        const datos = ctx.getImageData(0, 0, columnas, filas).data
        const brillo = new Float32Array(columnas * filas)
        for (let i = 0; i < brillo.length; i += 1) {
          brillo[i] = (datos[i * 4] * 0.3 + datos[i * 4 + 1] * 0.59 + datos[i * 4 + 2] * 0.11) / 255
        }
        luces.current = { columnas, filas, brillo }
      }
      img.onerror = () => respaldo && cargar(respaldo)
      img.src = src
    }
    cargar(medios.hero.poster, medios.hero.posterRespaldo)
    return () => {
      vivo = false
    }
  }, [visible])

  useEffect(() => {
    const c = lienzo.current
    if (!c) return
    const ctx = c.getContext?.('2d')
    if (!ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    if (c.width !== c.clientWidth * dpr) {
      c.width = c.clientWidth * dpr
      c.height = c.clientHeight * dpr
    }
    ctx.clearRect(0, 0, c.width, c.height)
    const mapa = luces.current
    const columnas = mapa?.columnas || 140
    const celda = c.width / columnas
    const filas = Math.ceil(c.height / celda)
    for (let f = 0; f < filas; f += 1) {
      for (let k = 0; k < columnas; k += 1) {
        const ruido = Math.abs(Math.sin(k * 12.9898 + f * 78.233) * 43758.5453) % 1
        const encendido = ruido < avance * 1.2 - 0.15
        const valor = mapa ? mapa.brillo[Math.min(mapa.filas - 1, f) * columnas + k] : 0.5
        const radio = encendido ? celda * (0.1 + valor * 0.42) : celda * 0.09
        ctx.fillStyle = encendido ? `rgba(242,240,234,${0.18 + valor * 0.5})` : 'rgba(242,240,234,0.08)'
        ctx.beginPath()
        ctx.arc(k * celda + celda / 2, f * celda + celda / 2, radio, 0, Math.PI * 2)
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
