import type { PublicCamera } from '../types'

export function normalizeWindyCameras(payload: unknown): PublicCamera[] {
  if (!payload || typeof payload !== 'object') return []
  const webcams = (payload as { webcams?: unknown }).webcams
  if (!Array.isArray(webcams)) return []
  return webcams.flatMap((entry) => {
    if (!entry || typeof entry !== 'object') return []
    const item = entry as Record<string, unknown>
    const location = item.location && typeof item.location === 'object' ? item.location as Record<string, unknown> : {}
    const player = item.player && typeof item.player === 'object' ? item.player as Record<string, unknown> : {}
    const images = item.images && typeof item.images === 'object' ? item.images as Record<string, unknown> : {}
    const current = images.current && typeof images.current === 'object' ? images.current as Record<string, unknown> : {}
    const urls = item.urls && typeof item.urls === 'object' ? item.urls as Record<string, unknown> : {}
    const url = item.url && typeof item.url === 'object' ? item.url as Record<string, unknown> : {}
    const stream = (value: unknown) => value && typeof value === 'object' ? (value as Record<string, unknown>).embed : undefined
    const latitude = Number(location.latitude)
    const longitude = Number(location.longitude)
    const id = String(item.webcamId ?? item.id ?? '')
    const embedUrl = stream(player.live) || stream(player.day) || stream(player.lifetime)
    const imageUrl = current.preview || current.thumbnail
    const sourceUrl = urls.detail || url.detail
    if (!id || !item.title || !Number.isFinite(latitude) || !Number.isFinite(longitude)
      || Math.abs(latitude) > 90 || Math.abs(longitude) > 180
      || (embedUrl && !String(embedUrl).startsWith('https://'))
      || (sourceUrl && !String(sourceUrl).startsWith('https://'))) return []
    return [{
      id: `windy-${id}`,
      name: String(item.title),
      city: String(location.city || location.region || 'Public viewpoint'),
      country: String(location.country || location.country_code || 'Unknown'),
      description: 'A public webcam entry supplied by the Windy Webcams API. Availability and location are controlled by its publisher.',
      provider: 'Windy Webcams',
      latitude,
      longitude,
      format: embedUrl ? 'live-video' as const : 'refreshing-image' as const,
      sourceUrl: String(sourceUrl || embedUrl || imageUrl || ''),
      ...(embedUrl ? { embedUrl: String(embedUrl) } : {}),
      ...(imageUrl && String(imageUrl).startsWith('https://') ? { imageUrl: String(imageUrl) } : {}),
      verifiedAt: String(item.lastUpdatedOn || new Date().toISOString()).slice(0, 10),
    }].filter((camera) => camera.sourceUrl || camera.imageUrl)
  })
}

export async function fetchWindyCameras(
  latitude: number,
  longitude: number,
  key: string,
  fetcher: typeof fetch = fetch,
  signal?: AbortSignal,
): Promise<PublicCamera[]> {
  if (!key.trim()) return []
  const url = new URL('https://api.windy.com/webcams/api/v3/webcams')
  url.searchParams.set('nearby', `${latitude},${longitude},250`)
  url.searchParams.set('limit', '50')
  url.searchParams.set('include', 'images,location,player,urls')
  const response = await fetcher(url, { signal, headers: { 'x-windy-api-key': key.trim(), Accept: 'application/json' } })
  if (!response.ok) throw new Error(`Windy Webcams returned HTTP ${response.status}. Check the key and provider quota.`)
  return normalizeWindyCameras(await response.json())
}

export function mergeCameras(...collections: PublicCamera[][]): PublicCamera[] {
  const unique = new Map<string, PublicCamera>()
  collections.flat().forEach((camera) => {
    if (!unique.has(camera.id)) unique.set(camera.id, camera)
  })
  return [...unique.values()]
}
