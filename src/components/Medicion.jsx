import { lazy, Suspense, useEffect, useState } from 'react'

const Analitica = lazy(() => import('@vercel/analytics/react').then((modulo) => ({ default: modulo.Analytics })))
const Velocidad = lazy(() =>
  import('@vercel/speed-insights/react').then((modulo) => ({ default: modulo.SpeedInsights }))
)

export default function Medicion() {
  const [listo, setListo] = useState(false)

  useEffect(() => {
    const arrancar = () => setListo(true)
    const inactivo = typeof window.requestIdleCallback === 'function'
    const id = inactivo ? window.requestIdleCallback(arrancar, { timeout: 2500 }) : window.setTimeout(arrancar, 1800)

    return () => {
      if (inactivo && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(id)
      else window.clearTimeout(id)
    }
  }, [])

  if (!listo) return null

  return (
    <Suspense fallback={null}>
      <Analitica />
      <Velocidad />
    </Suspense>
  )
}
