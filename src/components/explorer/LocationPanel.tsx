import { Camera, MapPin, X } from 'lucide-react'
import type { RankedCamera } from '../../lib/geo'
import { formatCoordinates, formatDistance } from '../../lib/geo'
import type { Place, PublicCamera } from '../../types'
import { tokens } from '../../tokens'

export function LocationPanel({ place, cameras, onCamera, onClose }: { place: Place; cameras: RankedCamera[]; onCamera: (camera: PublicCamera) => void; onClose: () => void }) {
  return (
    <section aria-label="Selected location" className="h-full overflow-y-auto border-l p-5" style={{ backgroundColor: tokens.color.surface, color: tokens.color.cardForeground, borderColor: tokens.color.border }}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: tokens.color.accent }}><MapPin className="h-4 w-4" />Selected location</div>
        <button type="button" aria-label="Close location panel" onClick={onClose} className="cursor-pointer rounded-lg p-1.5 hover:opacity-70"><X className="h-4 w-4" /></button>
      </div>
      <h2 className="mt-4 text-2xl font-semibold" style={{ fontFamily: tokens.font.heading }}>{place.name}</h2>
      {place.subtitle && <p className="mt-2 text-sm leading-5" style={{ color: tokens.color.mutedForeground }}>{place.subtitle}</p>}
      <p className="mt-4 font-mono text-xs">{formatCoordinates(place)}</p>
      <div className="mt-7 border-t pt-5" style={{ borderColor: tokens.color.border }}>
        <h3 className="flex items-center gap-2 text-sm font-semibold"><Camera className="h-4 w-4" />Documented public viewpoints</h3>
        <p className="mt-2 text-xs leading-5" style={{ color: tokens.color.mutedForeground }}>Nearest entries in the current catalog—not a claim that these cameras show the selected point.</p>
        {cameras.length ? <div className="mt-4 space-y-2">{cameras.map((camera) => (
          <button type="button" key={camera.id} onClick={() => onCamera(camera)} className="w-full cursor-pointer rounded-xl border p-4 text-left transition-opacity hover:opacity-75 focus-visible:outline-2" style={{ borderColor: tokens.color.border }}>
            <span className="block text-sm font-semibold">{camera.name}</span>
            <span className="mt-1 block text-xs" style={{ color: tokens.color.mutedForeground }}>{camera.city} · {formatDistance(camera.distanceKm)}</span>
          </button>
        ))}</div> : <p className="mt-4 rounded-xl p-4 text-sm" style={{ backgroundColor: tokens.color.muted, color: tokens.color.mutedForeground }}>No documented feeds are available for this area in the current catalog.</p>}
      </div>
    </section>
  )
}
