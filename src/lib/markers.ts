import { tokens } from '../tokens'

export function cameraMarkerDataUri(selected = false): string {
  const fill = selected ? tokens.color.accent : tokens.color.primary
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="54" viewBox="0 0 44 54"><path d="M22 1C11.5 1 3 9.5 3 20c0 14.3 19 32 19 32s19-17.7 19-32C41 9.5 32.5 1 22 1Z" fill="${fill}" stroke="${tokens.color.onPrimary}" stroke-width="2"/><circle cx="22" cy="20" r="11" fill="${tokens.color.onPrimary}"/><path d="M15 17.5 24 14l6 3v7l-6 3-9-3.5Z" fill="none" stroke="${fill}" stroke-width="2"/><circle cx="25" cy="20.5" r="2.5" fill="${fill}"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
