import { describe, expect, it } from 'vitest'
import { CURATED_CAMERAS } from '../data/cameras'
import { distanceKm, formatCoordinates, formatDistance, isValidCoordinates, rankCameras } from './geo'

describe('geographic calculations', () => {
  it('calculates zero distance and a known city-to-city distance', () => {
    const newYork = { latitude: 40.7128, longitude: -74.006 }
    const london = { latitude: 51.5074, longitude: -0.1278 }
    expect(distanceKm(newYork, newYork)).toBe(0)
    expect(distanceKm(newYork, london)).toBeCloseTo(5570, -2)
  })

  it('handles the antimeridian using the shortest arc', () => {
    const distance = distanceKm({ latitude: 0, longitude: 179.9 }, { latitude: 0, longitude: -179.9 })
    expect(distance).toBeCloseTo(22.23, 1)
  })

  it('rejects invalid coordinates', () => {
    expect(isValidCoordinates({ latitude: 91, longitude: 0 })).toBe(false)
    expect(() => distanceKm({ latitude: 91, longitude: 0 }, { latitude: 0, longitude: 0 })).toThrow()
    expect(rankCameras({ latitude: Number.NaN, longitude: 0 }, CURATED_CAMERAS)).toEqual([])
  })

  it('ranks the closest public cameras and applies the result limit', () => {
    const timesSquare = CURATED_CAMERAS[0]
    const ranked = rankCameras(timesSquare, CURATED_CAMERAS, 2)
    expect(ranked).toHaveLength(2)
    expect(ranked[0].id).toBe(timesSquare.id)
    expect(ranked[0].distanceKm).toBe(0)
    expect(ranked[1].distanceKm).toBeGreaterThan(0)
  })

  it('formats coordinates and distances for people', () => {
    expect(formatCoordinates({ latitude: -23.5, longitude: 15.25 })).toBe('23.5000° S  15.2500° E')
    expect(formatDistance(0.45)).toBe('450 m away')
    expect(formatDistance(14.32)).toBe('14.3 km away')
  })
})

describe('curated public camera catalog', () => {
  it('contains unique, attributed HTTPS entries with valid locations', () => {
    expect(CURATED_CAMERAS.length).toBeGreaterThanOrEqual(4)
    expect(new Set(CURATED_CAMERAS.map((camera) => camera.id)).size).toBe(CURATED_CAMERAS.length)
    for (const camera of CURATED_CAMERAS) {
      expect(isValidCoordinates(camera)).toBe(true)
      expect(camera.sourceUrl).toMatch(/^https:\/\//)
      expect(camera.provider.length).toBeGreaterThan(3)
      expect(camera.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })
})
