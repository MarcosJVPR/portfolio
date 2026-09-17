import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang, IDIOMAS, POR_DEFECTO, sinIdioma } from '../i18n/LanguageContext'

function enlace(clave, atributos) {
  let etiqueta = document.querySelector(`link[data-clave="${clave}"]`)
  if (!etiqueta) {
    etiqueta = document.createElement('link')
    etiqueta.dataset.clave = clave
    document.head.appendChild(etiqueta)
  }
  Object.entries(atributos).forEach(([nombre, valor]) => etiqueta.setAttribute(nombre, valor))
}

function propiedad(nombre, contenido) {
  let etiqueta = document.querySelector(`meta[property="${nombre}"]`)
  if (!etiqueta) {
    etiqueta = document.createElement('meta')
    etiqueta.setAttribute('property', nombre)
    document.head.appendChild(etiqueta)
  }
  etiqueta.setAttribute('content', contenido)
}

export default function Metadatos() {
  const { idioma } = useLang()
  const ubicacion = useLocation()

  useEffect(() => {
    const origen = window.location.origin
    const resto = sinIdioma(ubicacion.pathname)
    const canonica = `${origen}/${idioma}${resto}`

    enlace('canonical', { rel: 'canonical', href: canonica })

    IDIOMAS.forEach((otro) => {
      enlace(`alternate-${otro}`, {
        rel: 'alternate',
        hreflang: otro,
        href: `${origen}/${otro}${resto}`
      })
    })

    enlace('alternate-x-default', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: `${origen}/${POR_DEFECTO}${resto}`
    })

    propiedad('og:url', canonica)
    propiedad('og:locale', idioma === 'es' ? 'es_ES' : 'en_US')
  }, [idioma, ubicacion.pathname])

  return null
}
