export function resolverSitio() {
  const directo = process.env.SITIO
  if (directo) return directo.replace(/\/$/, '')

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  if (vercel) return `https://${vercel.replace(/\/$/, '')}`

  return null
}
