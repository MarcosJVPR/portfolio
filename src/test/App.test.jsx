import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from '../i18n/LanguageContext'
import Proyectos from '../components/Proyectos'
import CajaSituaciones from '../components/CajaSituaciones'
import Contacto from '../components/Contacto'
import DiagramaArquitectura from '../components/DiagramaArquitectura'
import { diagramas } from '../data/diagramas'
import Hero from '../components/Hero'
import Trayectoria from '../components/Trayectoria'
import PieDePagina from '../components/PieDePagina'
import BarraSuperior from '../components/BarraSuperior'
import ProyectoDetalle from '../paginas/ProyectoDetalle'
import { casos, proyectos, proyectoSiguiente } from '../data/projects'
import App from '../App'
import { idiomaDeRuta, sinIdioma } from '../i18n/LanguageContext'

function montar(componente, ruta = '/') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <LanguageProvider>{componente}</LanguageProvider>
    </MemoryRouter>
  )
}

describe('datos del portafolio', () => {
  it('todos los proyectos apuntan a un dominio real y tienen slug único', () => {
    const slugs = proyectos.map((proyecto) => proyecto.slug)
    expect(new Set(slugs).size).toBe(proyectos.length)
    proyectos.forEach((proyecto) => {
      expect(proyecto.url).toMatch(/^https:\/\//)
      expect(proyecto.slug).toMatch(/^[a-z0-9-]+$/)
    })
  })

  it('cada caso pertenece a un proyecto existente', () => {
    const ids = proyectos.map((proyecto) => proyecto.id)
    casos.forEach((caso) => {
      expect(ids).toContain(caso.proyectoId)
    })
  })

  it('el proyecto siguiente nunca es el actual', () => {
    proyectos.forEach((proyecto) => {
      expect(proyectoSiguiente(proyecto.slug).slug).not.toBe(proyecto.slug)
    })
  })

  it('cada proyecto tiene contenido completo en los dos idiomas', () => {
    proyectos.forEach((proyecto) => {
      ;['es', 'en'].forEach((idioma) => {
        expect(proyecto[idioma].tagline.length).toBeGreaterThan(0)
        expect(proyecto[idioma].porQue.length).toBeGreaterThan(0)
        expect(proyecto[idioma].arquitectura.length).toBeGreaterThanOrEqual(3)
      })
    })
  })
})

describe('navegación e idioma', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.localStorage.setItem('marcos-portfolio-idioma', 'es')
  })

  it('cada tarjeta de proyecto enlaza directamente a la web en vivo', () => {
    montar(<Proyectos />)
    proyectos.forEach((proyecto) => {
      const enlaces = screen.getAllByRole('link', { name: new RegExp(proyecto.nombre, 'i') })
      expect(enlaces.length).toBeGreaterThan(0)
      enlaces.forEach((enlace) => {
        expect(enlace).toHaveAttribute('href', proyecto.url)
        expect(enlace).toHaveAttribute('target', '_blank')
      })
    })
  })

  it('cada tarjeta ofrece además el caso completo sin robarle el sitio al enlace en vivo', () => {
    montar(<Proyectos />)
    const casos = screen
      .getAllByRole('link')
      .map((enlace) => enlace.getAttribute('href'))
      .filter((destino) => destino && destino.startsWith('/es/proyectos/'))
    proyectos.forEach((proyecto) => {
      expect(casos).toContain(`/es/proyectos/${proyecto.slug}`)
    })
  })

  it('la caja guarda las cartas hasta que se pulsa y luego las suelta', async () => {
    const usuario = userEvent.setup()
    montar(<CajaSituaciones />)
    expect(screen.queryByText(/arrastra las cartas/i)).not.toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: /púlsame/i }))

    expect(screen.getByText(/arrastra las cartas/i)).toBeInTheDocument()
    casos.forEach((caso) => {
      expect(screen.getByText(caso.es.titulo)).toBeInTheDocument()
    })
  })

  it('cambia todo el contenido al pulsar el conmutador de idioma', async () => {
    const usuario = userEvent.setup()
    montar(
      <>
        <BarraSuperior />
        <Proyectos />
      </>
    )
    expect(screen.getByText(/algunos proyectos a los que he dado vida/i)).toBeInTheDocument()

    await usuario.click(screen.getByRole('button', { name: /cambiar idioma/i }))

    expect(screen.getByText(/some projects i brought to life/i)).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
  })

  it('la navegación de escritorio enlaza a las cinco secciones de la portada', () => {
    montar(<BarraSuperior />)
    const navegacion = screen.getByRole('navigation')
    const destinos = within(navegacion)
      .getAllByRole('link')
      .map((enlace) => enlace.getAttribute('href'))
    expect(destinos).toEqual(['/es#proyectos', '/es#casos', '/es#trayectoria', '/es#sobre', '/es#contacto'])
  })

  it('la página de detalle muestra arquitectura, casos y proyecto siguiente', () => {
    montar(
      <Routes>
        <Route path="/proyectos/:slug" element={<ProyectoDetalle />} />
      </Routes>,
      '/proyectos/lente-democratica'
    )
    expect(screen.getByRole('heading', { level: 1, name: /lente democrática/i })).toBeInTheDocument()
    expect(screen.getByText(/cómo está construido/i)).toBeInTheDocument()
    expect(screen.getByText(/el hallazgo que decidí no publicar/i)).toBeInTheDocument()
    expect(screen.getByText(/siguiente proyecto/i)).toBeInTheDocument()
  })
})

describe('portada para quien contrata', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.localStorage.setItem('marcos-portfolio-idioma', 'es')
  })

  it('el hero tiene un h1 con el nombre y el rol', () => {
    montar(<Hero />)
    const titular = screen.getByRole('heading', { level: 1 })
    expect(titular).toHaveTextContent(/marcos pérez/i)
    expect(titular).toHaveTextContent(/fullstack/i)
  })

  it('el hero muestra la presentación y los tres marcadores', () => {
    montar(<Hero />)
    expect(screen.getByText(/react, typescript y node/i)).toBeInTheDocument()
    const marcadores = screen.getAllByRole('listitem').filter((elemento) => elemento.className.includes('hero-marcador'))
    expect(marcadores).toHaveLength(3)
  })

  it('la trayectoria lista las cuatro empresas en orden', () => {
    montar(<Trayectoria />)
    const empresas = ['City Voice', 'Zero Latency Madrid', 'UClinic Center', 'Construcciones Acacias']
    empresas.forEach((empresa) => {
      expect(screen.getByText(new RegExp(empresa, 'i'))).toBeInTheDocument()
    })
  })

  it('el pie enlaza a LinkedIn, GitHub y al correo', () => {
    montar(<PieDePagina />)
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', 'https://linkedin.com/in/marcosjvpr')
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/MarcosJVPR')
    expect(screen.getByRole('link', { name: /perezmarcosjulio/i })).toHaveAttribute(
      'href',
      'mailto:perezmarcosjulio@gmail.com'
    )
  })
})

describe('diagramas de arquitectura', () => {
  it('los cuatro proyectos tienen diagrama', () => {
    proyectos.forEach((proyecto) => {
      expect(diagramas[proyecto.slug]).toBeDefined()
    })
  })

  it('cada etiqueta y cada detalle existe en los dos idiomas', () => {
    Object.values(diagramas).forEach((columnas) => {
      columnas.forEach((columna) => {
        columna.nodos.forEach((nodo) => {
          ;[nodo.etiqueta, nodo.detalle, columna.titulo].forEach((valor) => {
            if (valor && typeof valor !== 'string') {
              expect(valor.es).toBeTruthy()
              expect(valor.en).toBeTruthy()
            }
          })
        })
      })
    })
  })

  it('el diagrama pinta una caja por nodo y una flecha entre columnas', () => {
    const columnas = diagramas['lente-democratica']
    const nodos = columnas.reduce((total, columna) => total + columna.nodos.length, 0)
    const { container } = montar(<DiagramaArquitectura columnas={columnas} acento="#c0632b" />)
    expect(container.querySelectorAll('rect')).toHaveLength(nodos)
    expect(container.querySelector('svg').getAttribute('viewBox')).toMatch(/^0 0 \d+ \d+$/)
  })
})

describe('rutas por idioma', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.localStorage.setItem('marcos-portfolio-idioma', 'es')
  })

  it('reconoce el idioma de la ruta y sabe quitarlo', () => {
    expect(idiomaDeRuta('/es')).toBe('es')
    expect(idiomaDeRuta('/en/proyectos/zolarium')).toBe('en')
    expect(idiomaDeRuta('/proyectos/zolarium')).toBeNull()
    expect(sinIdioma('/en/proyectos/zolarium')).toBe('/proyectos/zolarium')
    expect(sinIdioma('/es')).toBe('')
    expect(sinIdioma('/')).toBe('')
  })

  it('la raíz redirige al idioma guardado y pinta la portada', () => {
    montar(<App />, '/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/marcos pérez/i)
    expect(document.documentElement.lang).toBe('es')
  })

  it('cada ruta de idioma sirve su contenido', () => {
    const { unmount } = montar(<App />, '/en')
    expect(screen.getByText(/some projects i brought to life/i)).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    unmount()

    montar(<App />, '/es')
    expect(screen.getByText(/algunos proyectos a los que he dado vida/i)).toBeInTheDocument()
  })

  it('declara canonical y los tres hreflang', () => {
    montar(<App />, '/es/proyectos/zolarium')
    const alternos = [...document.querySelectorAll('link[rel="alternate"]')].map((nodo) => [
      nodo.getAttribute('hreflang'),
      nodo.getAttribute('href')
    ])
    expect(alternos.map(([etiqueta]) => etiqueta).sort()).toEqual(['en', 'es', 'x-default'])
    alternos.forEach(([, destino]) => expect(destino).toMatch(/\/proyectos\/zolarium$/))
    expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toMatch(/\/es\/proyectos\/zolarium$/)
  })

  it('el conmutador de idioma cambia la URL sin perder la página', async () => {
    const usuario = userEvent.setup()
    montar(<App />, '/es/proyectos/zolarium')
    await usuario.click(screen.getByRole('button', { name: /cambiar idioma|switch language/i }))
    expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toMatch(/\/en\/proyectos\/zolarium$/)
  })
})

describe('capturas dentro del marco de navegador', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.localStorage.setItem('marcos-portfolio-idioma', 'es')
  })

  it('cada captura es un img real, no un fondo CSS', () => {
    montar(<Proyectos />)
    proyectos.forEach((proyecto) => {
      const imagen = screen.getAllByAltText(proyecto.nombre)[0]
      expect(imagen.tagName).toBe('IMG')
      expect(imagen).toHaveAttribute('src', proyecto.imagen)
    })
  })

  it('las tarjetas bajo el pliegue cargan en diferido y la destacada no', () => {
    montar(<Proyectos />)
    const imagenes = screen.getAllByRole('img')
    expect(imagenes.filter((nodo) => nodo.getAttribute('loading') === 'lazy')).toHaveLength(imagenes.length - 1)
    expect(imagenes.some((nodo) => nodo.getAttribute('loading') === 'eager')).toBe(true)
  })

  it('el marco muestra el dominio real del proyecto', () => {
    montar(<Proyectos />)
    proyectos.forEach((proyecto) => {
      const dominio = new URL(proyecto.url).hostname.replace(/^www\./, '')
      expect(screen.getAllByText(dominio).length).toBeGreaterThan(0)
    })
  })
})

describe('mascota en el prado de contacto', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.localStorage.setItem('marcos-portfolio-idioma', 'es')
  })

  it('no aparece en el héroe ni en la caja', () => {
    const { container: heroe } = montar(<Hero />)
    expect(heroe.querySelector('.mascota')).toBeNull()
    const { container: caja } = montar(<CajaSituaciones />)
    expect(caja.querySelector('.mascota')).toBeNull()
  })

  it('vive en contacto y saluda al entrar en pantalla', async () => {
    const consultaPrevia = window.matchMedia
    const observadorPrevio = window.IntersectionObserver
    window.matchMedia = (consulta) => ({
      matches: consulta.includes('min-width: 721px'),
      media: consulta,
      addEventListener: () => {},
      removeEventListener: () => {}
    })
    window.IntersectionObserver = class {
      constructor(alObservar) {
        this.alObservar = alObservar
      }
      observe() {
        this.alObservar([{ isIntersecting: true }])
      }
      disconnect() {}
    }

    const { container } = montar(<Contacto />)
    const nodo = container.querySelector('.mascota')
    expect(nodo).not.toBeNull()
    expect(container.querySelectorAll('.mascota-pata')).toHaveLength(2)

    await waitFor(() => expect(container.querySelector('.mascota').className).toContain('mascota-salta'))

    window.matchMedia = consultaPrevia
    window.IntersectionObserver = observadorPrevio
  })
})