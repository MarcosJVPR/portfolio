export default function MarcoNavegador({ imagen, alt, dominio, prioridad = false }) {
  return (
    <span className="navegador">
      <span className="navegador-barra">
        <span className="navegador-puntos" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="navegador-url">{dominio}</span>
      </span>

      <span className="navegador-lienzo">
        <img
          src={imagen}
          alt={alt}
          loading={prioridad ? 'eager' : 'lazy'}
          decoding="async"
          width="1280"
          height="880"
        />
      </span>
    </span>
  )
}

export function dominioDe(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
