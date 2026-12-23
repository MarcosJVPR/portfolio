import Hero from '../components/Hero'
import Proyectos from '../components/Proyectos'
import Intro from '../estudio/Intro'
import NubeFotos from '../estudio/NubeFotos'
import Manifiesto from '../estudio/Manifiesto'
import Confianza from '../estudio/Confianza'
import Cierre from '../estudio/Cierre'
import Controles from '../estudio/Controles'
import Musica from '../estudio/Musica'
import { cambiarMedio } from '../estudio/medioEstado'

export default function Inicio() {
  return (
    <>
      <Intro alEntrar={(conSonido) => cambiarMedio({ sonido: conSonido, pausado: false })} />
      <Hero />
      <NubeFotos />
      <Proyectos />
      <Manifiesto />
      <Confianza />
      <Cierre />
      <Controles />
      <Musica />
    </>
  )
}
