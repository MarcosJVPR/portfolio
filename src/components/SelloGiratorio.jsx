import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { medios } from '../data/medios'

// Sello circular con texto que gira alrededor del logo
export default function SelloGiratorio({ className = '' }) {
  const { t } = useLang()
  const [logo, setLogo] = useState(medios.logo.sello)
  const texto = t.sello

  return (
    <div className={`sello ${className}`} aria-hidden="true">
      <svg className="sello-anillo" viewBox="0 0 200 200">
        <defs>
          <path id="sello-circulo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#sello-circulo" textLength="488" lengthAdjust="spacing">
            {texto}
          </textPath>
        </text>
      </svg>
      <img
        className="sello-logo"
        src={logo}
        alt=""
        width="64"
        height="64"
        onError={() => setLogo(medios.logo.respaldo)}
      />
    </div>
  )
}
