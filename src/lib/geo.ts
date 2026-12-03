import type { Coordinates, PublicCamera } from '../types'

const EARTH_RADIUS_KM = 6371

export function isValidCoordinates(point: Coordinates): boolean {
  return Number.isFinite(point.latitude) && Number.isFinite(point.longitude)
    && Math.abs(point.latitude) <= 90 && Math.abs(point.longitude) <= 180
}

export function distanceKm(a: Coordinates, b: Coordinates): number {
  if (!isValidCoordinates(a) || !isValidCoordinates(b)) {
    throw new Error('Cannot calculate distance between invalid coordinates.')
  }
  const toRadians = (value: number) => value * Math.PI / 180
  const latitudeDelta = toRadians(b.latitude - a.latitude)
  const longitudeDelta = toRadians(b.longitude - a.longitude)
  const latitudeA = toRadians(a.latitude)
  const latitudeB = toRadians(b.latitude)
  const haversine = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(latitudeA) * Math.cos(latitudeB) * Math.sin(longitudeDelta / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(haversine))
}

export function formatDistance(kilometres: number): string {
  if (kilometres < 1) return `${Math.max(1, Math.round(kilometres * 1000))} m away`
  if (kilometres < 100) return `${kilometres.toFixed(1)} km away`
  return `${Math.round(kilometres).toLocaleString()} km away`
}

export function formatCoordinates(point: Coordinates): string {
  const latitude = `${Math.abs(point.latitude).toFixed(4)}° ${point.latitude >= 0 ? 'N' : 'S'}`
  const longitude = `${Math.abs(point.longitude).toFixed(4)}° ${point.longitude >= 0 ? 'E' : 'W'}`
  return `${latitude}  ${longitude}`
}

export type RankedCamera = PublicCamera & { distanceKm: number }

export function rankCameras(point: Coordinates, cameras: PublicCamera[], limit = 5): RankedCamera[] {
  if (!isValidCoordinates(point)) return []
  return cameras
    .filter((camera) => isValidCoordinates(camera))
    .map((camera) => ({ ...camera, distanceKm: distanceKm(point, camera) }))
    .sort((a, b) => a.distanceKm - b.distanceKm || a.name.localeCompare(b.name))
    .slice(0, Math.max(0, limit))
}
