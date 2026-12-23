// Rutas del material audiovisual. Mientras un fichero no exista, el componente
// usa el respaldo y la web sigue funcionando. Para cambiar un archivo, déjalo
// en public/ con el nombre de aquí y no hace falta tocar código.
export const medios = {
  hero: {
    video: '/video/hero.mp4',
    videoWebm: '/video/hero.webm',
    poster: '/video/hero-poster.jpg',
    posterRespaldo: '/arte/hero-ciudad-1920.webp'
  },
  musica: '/material/musica.mp3',
  logo: {
    sello: '/material/logo.svg',
    respaldo: '/favicon.svg'
  },
  // Una ventana iluminada por proyecto, en el orden de src/data/projects.js
  ciudad: '/material/ciudad-noche.webp'
}
