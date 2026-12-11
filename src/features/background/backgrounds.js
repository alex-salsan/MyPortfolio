import { lazy } from 'react'

// Cada fondo se descarga solo si se elige (Three.js pesa ~120 KB comprimido)
export const BACKGROUNDS = [
  {
    id: 'grid',
    label: 'Rejilla 3D',
    description: 'Rejilla de modelado 3D que se hunde bajo el cursor',
    requiresGpu: true,
    Component: lazy(() => import('./GridBackground/GridBackground')),
  },
  {
    id: 'bokeh',
    label: 'Bokeh',
    description: 'Luces desenfocadas que se enfocan alrededor del cursor',
    Component: lazy(() => import('./BokehBackground/BokehBackground')),
  },
  {
    id: 'film',
    label: 'Revelado',
    description: 'Grano de película y fugas de luz que siguen al cursor',
    Component: lazy(() => import('./FilmBackground/FilmBackground')),
  },
]

// Software renderers that browsers use when hardware acceleration is off
const SOFTWARE_RENDERERS = /swiftshader|llvmpipe|softpipe|basic render|software/i

/**
 * True when WebGL runs on the graphics card. Without hardware acceleration the
 * 3D grid renders slowly and looks broken, so it is hidden.
 */
const hasHardwareWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    // Returns null when the browser would fall back to a slow software renderer
    const gl = canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true })
    if (!gl) return false

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()

    return !SOFTWARE_RENDERERS.test(renderer)
  } catch {
    return false
  }
}

/** Backgrounds this browser can show well. Call once and keep the result. */
export const getAvailableBackgrounds = () => {
  const hasGpu = hasHardwareWebGL()
  return BACKGROUNDS.filter((background) => hasGpu || !background.requiresGpu)
}

export const DEFAULT_BACKGROUND_ID = 'grid'

const STORAGE_KEY = 'portfolio:background'

// localStorage puede no estar disponible (modo privado, cookies bloqueadas…)
export const readStoredBackgroundId = (available) => {
  const isAvailable = (id) => available.some((background) => background.id === id)
  const fallback = isAvailable(DEFAULT_BACKGROUND_ID) ? DEFAULT_BACKGROUND_ID : available[0].id

  try {
    const id = localStorage.getItem(STORAGE_KEY)
    return isAvailable(id) ? id : fallback
  } catch {
    return fallback
  }
}

export const storeBackgroundId = (id) => {
  try {
    localStorage.setItem(STORAGE_KEY, id)
  } catch {
    // Sin almacenamiento la elección solo dura esta visita
  }
}
