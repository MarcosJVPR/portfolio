import { Navigate, Route, Routes } from 'react-router-dom'
import { useLang, IDIOMAS } from './i18n/LanguageContext'
import BarraSuperior from './components/BarraSuperior'
import SketchFilters from './components/SketchFilters'
import Grano from './components/Grano'
import Cielo from './components/Cielo'
import MarcoPapel from './components/MarcoPapel'
import Destellos from './components/Destellos'
import DesplazarArriba from './components/DesplazarArriba'
import PieDePagina from './components/PieDePagina'
import DatosEstructurados from './components/DatosEstructurados'
import Metadatos from './components/Metadatos'
import Medicion from './components/Medicion'
import Inicio from './paginas/Inicio'
import ProyectoDetalle from './paginas/ProyectoDetalle'
import NoEncontrado from './paginas/NoEncontrado'

function Raiz() {
  const { idioma } = useLang()
  return <Navigate to={`/${idioma}`} replace />
}

export default function App() {
  const { t } = useLang()

  return (
    <>
      <a href="#contenido" className="saltar-contenido">
        {t.saltar}
      </a>
      <Cielo />
      <SketchFilters />
      <Metadatos />
      <Medicion />
      <DatosEstructurados />
      <DesplazarArriba />
      <BarraSuperior />
      <main id="contenido">
        <Routes>
          <Route path="/" element={<Raiz />} />
          {IDIOMAS.map((idioma) => (
            <Route key={idioma} path={`/${idioma}`} element={<Inicio />} />
          ))}
          {IDIOMAS.map((idioma) => (
            <Route key={`${idioma}-detalle`} path={`/${idioma}/proyectos/:slug`} element={<ProyectoDetalle />} />
          ))}
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>
      <PieDePagina />
      <Destellos />
      <Grano />
      <MarcoPapel />
    </>
  )
}