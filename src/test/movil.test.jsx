import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LanguageProvider } from '../i18n/LanguageContext'
import App from '../App'

function movil(ancho) {
  window.matchMedia = (consulta) => {
    const minimo = consulta.match(/min-width:\s*(\d+)px/)
    const maximo = consulta.match(/max-width:\s*(\d+)px/)
    let coincide = false
    if (minimo) coincide = ancho >= Number(minimo[1])
    if (maximo) coincide = ancho <= Number(maximo[1])
    return { matches: coincide, media: consulta, addEventListener: () => {}, removeEventListener: () => {} }
  }
}

describe('portada en 375px', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.localStorage.setItem('marcos-portfolio-idioma', 'es')
    movil(375)
  })

  it('sirve la versión de móvil sin piezas de escritorio ni huecos de accesibilidad', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/es']}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </MemoryRouter>
    )

    const piezas = {
      'burbujas flotantes': '.hero-burbujas',
      'marcadores dentro de la tarjeta': '.hero-marcadores',
      mascota: '.mascota',
      'planta de trayectoria': '.planta',
      'contador de monedas': '.contador-monedas',
      'marcos de navegador': '.navegador',
      'esquinas de encuadre': '.encuadre',
      retrato: '.retrato img',
      'pie de pagina': '.pie',
      'enlace de salto': '.saltar-contenido'
    }

    Object.entries(piezas).forEach(([nombre, selector]) => {
      const n = container.querySelectorAll(selector).length
      console.log(`  ${nombre.padEnd(34)} ${n}`)
    })

    const enlaces = [...container.querySelectorAll('a[href], button')]
    console.log(`  ${'enlaces y botones totales'.padEnd(34)} ${enlaces.length}`)

    const oculto = (nodo) => {
      let actual = nodo
      while (actual) {
        if (actual.getAttribute && actual.getAttribute('aria-hidden') === 'true') return true
        actual = actual.parentElement
      }
      return false
    }

    const sinTexto = enlaces.filter(
      (n) => !n.textContent.trim() && !n.getAttribute('aria-label') && !oculto(n)
    )
    console.log(`  ${'sin nombre accesible'.padEnd(34)} ${sinTexto.length}`)

    const imagenes = [...container.querySelectorAll('img')]
    const sinDimension = imagenes.filter((n) => !n.getAttribute('width') || !n.getAttribute('height'))
    console.log(`  ${'imgs sin width/height'.padEnd(34)} ${sinDimension.length} de ${imagenes.length}`)

    const encabezados = [...container.querySelectorAll('h1,h2,h3,h4')].map((n) => Number(n.tagName[1]))
    let saltos = 0
    encabezados.forEach((nivel, i) => {
      if (i > 0 && nivel - encabezados[i - 1] > 1) saltos += 1
    })
    console.log(`  ${'saltos de nivel de encabezado'.padEnd(34)} ${saltos}  (h1: ${encabezados.filter((n) => n === 1).length})`)

    expect(container.querySelectorAll('.hero-burbujas')).toHaveLength(0)
    expect(container.querySelectorAll('.mascota')).toHaveLength(0)
    expect(container.querySelectorAll('.planta')).toHaveLength(0)
    expect(container.querySelectorAll('.hero-marcadores')).toHaveLength(1)
    expect(sinTexto).toHaveLength(0)
    expect(sinDimension).toHaveLength(0)
    expect(saltos).toBe(0)
  })
})
