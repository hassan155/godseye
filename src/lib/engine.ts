import type { Place, PublicCamera } from '../types'

export type GlobeEngine = {
  flyTo: (place: Place, height?: number) => void
  zoom: (direction: 'in' | 'out') => void
  resetNorth: () => void
  home: () => void
  setCameras: (cameras: PublicCamera[]) => void
  setSelectedLocation: (place: Place | null) => void
  destroy: () => void
}

export type GlobeEngineOptions = {
  mode: 'open' | 'google'
  googleKey?: string
  reducedMotion: boolean
  onLocationSelect: (place: Place) => void
  onCameraSelect: (cameraId: string) => void
  onDegraded: (message: string) => void
}
