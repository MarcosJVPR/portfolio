import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import es from './es'
import en from './en'

const diccionarios = { es, en }

export const IDIOMAS = ['es', 'en']
export const POR_DEFECTO = 'en'

const CLAVE = 'marcos-portfolio-idioma'

export function detectarIdioma() {
  if (typeof window === 'undefined') return POR_DEFECTO

  const guardado = window.localStorage.getItem(CLAVE)
  if (IDIOMAS.includes(guardado)) return guardado

  const preferidos =
    Array.isArray(window.navigator.languages) && window.navigator.languages.length > 0
      ? window.navigator.languages
      : [window.navigator.language]

  for (const etiqueta of preferidos) {
    const base = String(etiqueta || '')
      .toLowerCase()
      .split('-')[0]
    if (IDIOMAS.includes(base)) return base
  }

  return POR_DEFECTO
}

export function idiomaDeRuta(ruta) {
  const primero = ruta.split('/')[1]
  return IDIOMAS.includes(primero) ? primero : null
}

export function sinIdioma(ruta) {
  const actual = idiomaDeRuta(ruta)
  if (!actual) return ruta === '/' ? '' : ruta
  const resto = ruta.slice(actual.length + 1)
  return resto === '/' ? '' : resto
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const ubicacion = useLocation()
  const navegar = useNavigate()

  const enRuta = idiomaDeRuta(ubicacion.pathname)
  const idioma = enRuta || detectarIdioma()

  useEffect(() => {
    window.localStorage.setItem(CLAVE, idioma)
    document.documentElement.lang = idioma
    document.title = diccionarios[idioma].meta.titulo
    const descripcion = document.querySelector('meta[name="description"]')
    if (descripcion) descripcion.setAttribute('content', diccionarios[idioma].meta.descripcion)
  }, [idioma])

  const ruta = useCallback((sufijo = '') => `/${idioma}${sufijo}`, [idioma])

  const alternar = useCallback(() => {
    const destino = idioma === 'es' ? 'en' : 'es'
    const resto = sinIdioma(ubicacion.pathname)
    navegar(`/${destino}${resto}${ubicacion.hash}`)
  }, [idioma, navegar, ubicacion.pathname, ubicacion.hash])

  const valor = useMemo(
    () => ({ idioma, t: diccionarios[idioma], ruta, alternar }),
    [idioma, ruta, alternar]
  )

  return <LanguageContext.Provider value={valor}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const contexto = useContext(LanguageContext)
  if (!contexto) throw new Error('useLang debe usarse dentro de LanguageProvider')
  return contexto
}