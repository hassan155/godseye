export type Coordinates = {
  latitude: number
  longitude: number
}

export type Place = Coordinates & {
  name: string
  subtitle?: string
}

export type CameraFormat = 'live-video' | 'refreshing-image' | 'timelapse'

export type PublicCamera = Coordinates & {
  id: string
  name: string
  city: string
  country: string
  description: string
  provider: string
  sourceUrl: string
  embedUrl?: string
  imageUrl?: string
  format: CameraFormat
  verifiedAt: string
}

export type ProviderMode = 'open' | 'google'

export type AppConfiguration = {
  onboarded: boolean
  mode: ProviderMode
  googleKey: string
  windyKey: string
  showCameras: boolean
}

export type GlobeStatus = 'loading' | 'ready' | 'degraded' | 'error'
