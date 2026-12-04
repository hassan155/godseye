import { describe, expect, it, vi } from 'vitest'
import { parseNominatimResults, parseReversePlace, reverseGeocode, searchPlaces } from './places'
import { DEFAULT_CONFIGURATION } from './configuration'

const configuration = { ...DEFAULT_CONFIGURATION, onboarded: true }

function response(payload: unknown, ok = true, status = 200): Response {
  return { ok, status, json: async () => payload } as Response
}

describe('place provider adapters', () => {
  it('parses valid OpenStreetMap results and rejects malformed coordinates', () => {
    const results = parseNominatimResults([
      { lat: '51.5074', lon: '-0.1278', display_name: 'London, England' },
      { lat: '200', lon: '0', display_name: 'Invalid' },
      null,
    ])
    expect(results).toEqual([{ name: 'London', subtitle: 'London, England', latitude: 51.5074, longitude: -0.1278 }])
  })

  it('uses OpenStreetMap search without an API key', async () => {
    const fetcher = vi.fn().mockResolvedValue(response([{ lat: '40.7128', lon: '-74.006', display_name: 'New York, USA' }]))
    const signal = new AbortController().signal
    await expect(searchPlaces(' New York ', configuration, fetcher, signal)).resolves.toHaveLength(1)
    const [url, options] = fetcher.mock.calls[0]
    expect(url.hostname).toBe('nominatim.openstreetmap.org')
    expect(url.searchParams.get('q')).toBe('New York')
    expect(options.signal).toBe(signal)
    expect(url.searchParams.has('key')).toBe(false)
  })

  it('uses Google geocoding only in Google mode', async () => {
    const fetcher = vi.fn().mockResolvedValue(response({ status: 'OK', results: [{ formatted_address: 'London, UK', geometry: { location: { lat: 51.5, lng: -0.12 } } }] }))
    const results = await searchPlaces('London', { mode: 'google', googleKey: 'test-google-key-123456789012345' }, fetcher)
    expect(results[0]).toMatchObject({ name: 'London', latitude: 51.5 })
    const url = fetcher.mock.calls[0][0] as URL
    expect(url.hostname).toBe('maps.googleapis.com')
    expect(url.searchParams.get('key')).toBe('test-google-key-123456789012345')
  })

  it('surfaces provider failures and preserves fallback place details', async () => {
    const fetcher = vi.fn().mockResolvedValue(response({ status: 'REQUEST_DENIED', error_message: 'Key rejected' }))
    await expect(searchPlaces('London', { mode: 'google', googleKey: 'test-google-key-123456789012345' }, fetcher)).rejects.toThrow('Key rejected')
    expect(parseReversePlace({}, { name: 'Pin', latitude: 1, longitude: 2 }).name).toBe('Pin')
    const reverseFetcher = vi.fn().mockResolvedValue(response({ address: { city: 'Nairobi' }, display_name: 'Nairobi, Kenya' }))
    await expect(reverseGeocode({ name: 'Pin', latitude: -1.286, longitude: 36.817 }, reverseFetcher)).resolves.toMatchObject({ name: 'Nairobi', subtitle: 'Nairobi, Kenya' })
  })

  it('does not search for empty or one-character queries', async () => {
    const fetcher = vi.fn()
    await expect(searchPlaces('a', configuration, fetcher)).resolves.toEqual([])
    expect(fetcher).not.toHaveBeenCalled()
  })
})
