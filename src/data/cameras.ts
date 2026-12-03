import type { PublicCamera } from '../types'

/**
 * Only explicitly public, provider-hosted streams belong here. Coordinates are
 * approximate public viewpoints, never private camera locations. verifiedAt
 * records a successful provider metadata/link check, not continuous uptime.
 */
export const CURATED_CAMERAS: PublicCamera[] = [
  {
    id: 'earthcam-times-square',
    name: 'Times Square',
    city: 'New York City',
    country: 'United States',
    description: 'A public EarthCam view over the Times Square plaza and its surrounding streets.',
    provider: 'EarthCam via YouTube',
    latitude: 40.758,
    longitude: -73.9855,
    format: 'live-video',
    sourceUrl: 'https://www.youtube.com/watch?v=rnXIjl_Rzy4',
    embedUrl: 'https://www.youtube-nocookie.com/embed/rnXIjl_Rzy4?rel=0',
    verifiedAt: '2026-12-03',
  },
  {
    id: 'namibiacam-namib-desert',
    name: 'Namib Desert',
    city: 'Namib-Naukluft National Park',
    country: 'Namibia',
    description: 'A public landscape stream from NamibiaCam overlooking the Namib Desert environment.',
    provider: 'NamibiaCam via YouTube',
    latitude: -23.0013,
    longitude: 15.3966,
    format: 'live-video',
    sourceUrl: 'https://www.youtube.com/watch?v=ydYDqZQpim8',
    embedUrl: 'https://www.youtube-nocookie.com/embed/ydYDqZQpim8?rel=0',
    verifiedAt: '2026-12-03',
  },
  {
    id: 'tilton-traffic-camera',
    name: 'Tilton Traffic Camera',
    city: 'Tilton',
    country: 'United States',
    description: 'A publicly hosted Village of Tilton traffic-camera stream.',
    provider: 'Village of Tilton via YouTube',
    latitude: 39.7117,
    longitude: -87.6447,
    format: 'live-video',
    sourceUrl: 'https://www.youtube.com/watch?v=5_XSYlAfJZM',
    embedUrl: 'https://www.youtube-nocookie.com/embed/5_XSYlAfJZM?rel=0',
    verifiedAt: '2026-12-03',
  },
  {
    id: 'explore-tropical-reef',
    name: 'Tropical Reef',
    city: 'Cayman Islands',
    country: 'Caribbean',
    description: 'An underwater public nature stream operated by Explore Live Nature Cams.',
    provider: 'Explore.org via YouTube',
    latitude: 19.3133,
    longitude: -81.2546,
    format: 'live-video',
    sourceUrl: 'https://www.youtube.com/watch?v=DHUnz4dyb54',
    embedUrl: 'https://www.youtube-nocookie.com/embed/DHUnz4dyb54?rel=0',
    verifiedAt: '2026-12-03',
  },
]

export function getCamera(id: string): PublicCamera | undefined {
  return CURATED_CAMERAS.find((camera) => camera.id === id)
}
