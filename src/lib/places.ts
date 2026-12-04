import type { AppConfiguration, Place } from '../types'

type FetchLike = typeof fetch

function text(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

export function parseNominatimResults(value: unknown): Place[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== 'object') return []
    const item = entry as Record<string, unknown>
    const latitude = Number(item.lat)
    const longitude = Number(item.lon)
    const name = text(item.name) || text(item.display_name).split(',')[0]
    if (!name || !Number.isFinite(latitude) || !Number.isFinite(longitude)
      || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return []
    return [{
      name,
      subtitle: text(item.display_name),
      latitude,
      longitude,
    }]
  })
}

export function parseReversePlace(value: unknown, fallback: Place): Place {
  if (!value || typeof value !== 'object') return fallback
  const item = value as Record<string, unknown>
  const address = item.address && typeof item.address === 'object'
    ? item.address as Record<string, unknown>
    : {}
  const name = text(address.city) || text(address.town) || text(address.village)
    || text(address.state) || text(item.name) || fallback.name
  return { ...fallback, name, subtitle: text(item.display_name) || fallback.subtitle }
}

async function responseJson(response: Response): Promise<unknown> {
  if (!response.ok) throw new Error(`Place provider returned HTTP ${response.status}.`)
  return response.json() as Promise<unknown>
}

export async function searchPlaces(
  query: string,
  configuration: Pick<AppConfiguration, 'mode' | 'googleKey'>,
  fetcher: FetchLike = fetch,
  signal?: AbortSignal,
): Promise<Place[]> {
  const trimmed = query.trim()
  if (trimmed.length < 2) return []
  if (configuration.mode === 'google') {
    const url = new URL('https://maps.googleapis.com/maps/api/geocode/json')
    url.searchParams.set('address', trimmed)
    url.searchParams.set('key', configuration.googleKey)
    const payload = await responseJson(await fetcher(url, { signal })) as {
      status?: string
      results?: Array<{ formatted_address?: string; geometry?: { location?: { lat?: number; lng?: number } } }>
      error_message?: string
    }
    if (payload.status !== 'OK' && payload.status !== 'ZERO_RESULTS') {
      throw new Error(payload.error_message || `Google Geocoding returned ${payload.status || 'an unknown error'}.`)
    }
    return (payload.results ?? []).slice(0, 6).flatMap((result) => {
      const latitude = result.geometry?.location?.lat
      const longitude = result.geometry?.location?.lng
      if (typeof latitude !== 'number' || typeof longitude !== 'number' || !result.formatted_address) return []
      return [{ name: result.formatted_address.split(',')[0], subtitle: result.formatted_address, latitude, longitude }]
    })
  }
  const url = new URL('https://nominatim.openstreetmap.org/search')
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('limit', '6')
  url.searchParams.set('q', trimmed)
  const response = await fetcher(url, { signal, headers: { Accept: 'application/json' } })
  return parseNominatimResults(await responseJson(response))
}

export async function reverseGeocode(
  place: Place,
  fetcher: FetchLike = fetch,
  signal?: AbortSignal,
): Promise<Place> {
  const url = new URL('https://nominatim.openstreetmap.org/reverse')
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('lat', String(place.latitude))
  url.searchParams.set('lon', String(place.longitude))
  const response = await fetcher(url, { signal, headers: { Accept: 'application/json' } })
  return parseReversePlace(await responseJson(response), place)
}
