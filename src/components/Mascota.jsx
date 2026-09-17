import { useCallback, useEffect, useRef, useState } from 'react'
import { useEnPantalla } from '../hooks/useEnPantalla'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useConsulta } from '../hooks/useConsulta'

export default function Mascota({ celebrando = false }) {
  const [contenedor, visible] = useEnPantalla()
  const reducido = useReducedMotion()
  const haySitio = useConsulta('(min-width: 721px)')
  const [saltando, setSaltando] = useState(false)
  const temporizador = useRef(null)
  const saludado = useRef(false)

  const saltar = useCallback(() => {
    if (reducido) return
    window.clearTimeout(temporizador.current)
    setSaltando(true)
    temporizador.current = window.setTimeout(() => setSaltando(false), 900)
  }, [reducido])

  useEffect(() => {
    if (celebrando) saltar()
  }, [celebrando, saltar])

  useEffect(() => {
    if (!visible || saludado.current) return
    saludado.current = true
    const espera = window.setTimeout(saltar, 420)
    return () => window.clearTimeout(espera)
  }, [visible, saltar])

  useEffect(() => () => window.clearTimeout(temporizador.current), [])

  if (!haySitio) return null

  return (
    <div ref={contenedor} className={`mascota${saltando ? ' mascota-salta' : ''}`}>
      <div className="mascota-cuerpo" onPointerEnter={saltar} role="presentation">
        <svg viewBox="0 0 90 96" width="100%" height="100%" aria-hidden="true">
          <g className="trazo">
            <ellipse className="mascota-sombra" cx="45" cy="88" rx="24" ry="5" fill="var(--color-tinta)" opacity="0.18" />

            <g className="mascota-pata mascota-pata-izq">
              <path d="M34 72 L31 86" stroke="var(--color-tinta)" strokeWidth="3.4" strokeLinecap="round" fill="none" />
              <path d="M27 86 L36 86" stroke="var(--color-tinta)" strokeWidth="3.4" strokeLinecap="round" />
            </g>

            <g className="mascota-pata mascota-pata-der">
              <path d="M56 72 L59 86" stroke="var(--color-tinta)" strokeWidth="3.4" strokeLinecap="round" fill="none" />
              <path d="M54 86 L63 86" stroke="var(--color-tinta)" strokeWidth="3.4" strokeLinecap="round" />
            </g>

            <path
              d="M45 20 C63 20, 74 36, 74 52 C74 68, 61 77, 45 77 C29 77, 16 68, 16 52 C16 36, 27 20, 45 20 Z"
              fill="#fdfaf2"
              stroke="var(--color-tinta)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            <path
              d="M45 21 C43 13, 47 5, 56 3 C58 12, 53 19, 45 21 Z"
              fill="var(--color-hoja)"
              stroke="var(--color-tinta)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M53 7 C50 11, 47 15, 45 20" stroke="var(--color-musgo)" strokeWidth="1.6" fill="none" strokeLinecap="round" />

            <ellipse cx="25" cy="58" rx="6" ry="4.2" fill="var(--color-cobre)" opacity="0.4" />
            <ellipse cx="65" cy="58" rx="6" ry="4.2" fill="var(--color-cobre)" opacity="0.4" />

            <g className="mascota-ojos">
              <path d="M34 50 L34 55" stroke="var(--color-tinta)" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M56 50 L56 55" stroke="var(--color-tinta)" strokeWidth="3.6" strokeLinecap="round" />
            </g>

            <path d="M40 62 Q45 67 50 62" fill="none" stroke="var(--color-tinta)" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  )
}