import { describe, expect, it } from 'vitest'
import { pesosDelDia, aplicarDia, DIA_QUIETO } from '../hooks/useAvanceDia'

describe('ciclo del día', () => {
  it('empieza y termina de noche y es pleno día a mitad de página', () => {
    expect(pesosDelDia(0).noche).toBe(1)
    expect(pesosDelDia(1).noche).toBe(1)
    expect(pesosDelDia(0.5).dia).toBe(1)
    expect(pesosDelDia(0.5).noche).toBe(0)
  })

  it('acota valores fuera de rango', () => {
    expect(pesosDelDia(-3)).toEqual(pesosDelDia(0))
    expect(pesosDelDia(9)).toEqual(pesosDelDia(1))
  })

  it('el estado quieto (movimiento reducido) es de día y legible', () => {
    const raiz = document.createElement('div')
    aplicarDia(DIA_QUIETO, raiz)
    expect(raiz.dataset.fase).toBe('dia')
    expect(raiz.style.getPropertyValue('--peso-dia')).toBe('1.000')
  })
})
