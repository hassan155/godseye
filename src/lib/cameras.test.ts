import { describe, expect, it, vi } from 'vitest'
import { fetchWindyCameras, mergeCameras, normalizeWindyCameras } from './cameras'
import { CURATED_CAMERAS } from '../data/cameras'

const validWindyEntry = {
  webcamId: 42,
  title: 'Harbor public view',
  location: { latitude: 51.95, longitude: 1.35, city: 'Harwich', country: 'United Kingdom' },
  player: { live: { embed: 'https://webcams.windy.com/embed/42' } },
  images: { current: { preview: 'https://images.example/harbor.jpg' } },
  urls: { detail: 'https://www.windy.com/webcams/42' },
  lastUpdatedOn: '2026-12-03T12:00:00Z',
}

describe('camera provider adapters', () => {
  it('normalizes valid public webcam metadata without assuming uptime', () => {
    const cameras = normalizeWindyCameras({ webcams: [validWindyEntry, { webcamId: 3, location: { latitude: 999 } }, null] })
    expect(cameras).toHaveLength(1)
    expect(cameras[0]).toMatchObject({ id: 'windy-42', name: 'Harbor public view', provider: 'Windy Webcams', latitude: 51.95, verifiedAt: '2026-12-03' })
  })

  it('rejects insecure publisher URLs and malformed payloads', () => {
    expect(normalizeWindyCameras(null)).toEqual([])
    expect(normalizeWindyCameras({ webcams: [{ ...validWindyEntry, player: { live: { embed: 'http://insecure.example' } } }] })).toEqual([])
  })

  it('requests nearby webcams with the key in a header, not the URL', async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ webcams: [validWindyEntry] }) })
    const signal = new AbortController().signal
    const cameras = await fetchWindyCameras(51.95, 1.35, 'secret-windy-key', fetcher, signal)
    expect(cameras).toHaveLength(1)
    const [url, options] = fetcher.mock.calls[0]
    expect(url.searchParams.get('nearby')).toBe('51.95,1.35,250')
    expect(url.toString()).not.toContain('secret-windy-key')
    expect(options.headers['x-windy-api-key']).toBe('secret-windy-key')
    expect(options.signal).toBe(signal)
  })

  it('reports provider HTTP errors and deduplicates camera ids', async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: false, status: 403 })
    await expect(fetchWindyCameras(1, 2, 'bad-key', fetcher)).rejects.toThrow('HTTP 403')
    expect(mergeCameras(CURATED_CAMERAS, [CURATED_CAMERAS[0]])).toHaveLength(CURATED_CAMERAS.length)
  })
})
