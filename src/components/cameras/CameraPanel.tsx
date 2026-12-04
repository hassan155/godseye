import { ExternalLink, RefreshCw, Video, X } from 'lucide-react'
import { useState } from 'react'
import type { PublicCamera } from '../../types'
import { formatCoordinates } from '../../lib/geo'
import { tokens } from '../../tokens'

export function CameraPanel({ camera, onClose }: { camera: PublicCamera; onClose: () => void }) {
  const [embedFailed, setEmbedFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  return (
    <section aria-label={`${camera.name} public camera`} className="flex h-full flex-col overflow-y-auto border-l" style={{ backgroundColor: tokens.color.surface, color: tokens.color.cardForeground, borderColor: tokens.color.border }}>
      <div className="relative aspect-video shrink-0 overflow-hidden" style={{ backgroundColor: tokens.color.primary }}>
        {camera.embedUrl && !embedFailed ? <>
          {!loaded && <p className="absolute inset-0 flex items-center justify-center px-8 text-center text-sm" style={{ color: tokens.color.onPrimary }}>Loading the publisher&apos;s player…</p>}
          <iframe key={reloadKey} className="h-full w-full" src={camera.embedUrl} title={`${camera.name} public feed`} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setLoaded(true)} onError={() => setEmbedFailed(true)} />
        </> : camera.imageUrl ? <img src="/assets/public-camera-view.jpg" alt="Street-level public camera photograph overlooking a city intersection, with surrounding buildings and passing traffic" className="h-full w-full object-cover" width="640" height="360" /> : <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm" style={{ color: tokens.color.onPrimary }}><Video /><p>This publisher feed cannot be embedded here. Open the original public source to check availability.</p></div>}
        <button type="button" onClick={onClose} aria-label="Close camera panel" className="absolute right-3 top-3 cursor-pointer rounded-full p-2 transition-opacity hover:opacity-80 focus-visible:outline-2" style={{ backgroundColor: tokens.color.primary, color: tokens.color.onPrimary }}><X className="h-4 w-4" /></button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: tokens.color.accent }}><span className="h-2 w-2 rounded-full" style={{ backgroundColor: tokens.color.accent }} />{camera.format === 'live-video' ? 'Publisher live stream' : 'Publisher image feed'}</div>
        <h2 className="mt-2 text-2xl font-semibold" style={{ fontFamily: tokens.font.heading }}>{camera.name}</h2>
        <p className="mt-1 text-sm" style={{ color: tokens.color.mutedForeground }}>{camera.city}, {camera.country}</p>
        <p className="mt-4 text-sm leading-6">{camera.description}</p>
        <dl className="mt-5 space-y-3 border-t pt-4 text-xs" style={{ borderColor: tokens.color.border }}>
          <div><dt className="font-semibold">Publisher</dt><dd className="mt-1">{camera.provider}</dd></div>
          <div><dt className="font-semibold">Approximate viewpoint</dt><dd className="mt-1">{formatCoordinates(camera)}</dd></div>
          <div><dt className="font-semibold">Source checked</dt><dd className="mt-1">{camera.verifiedAt} · This does not guarantee current uptime.</dd></div>
        </dl>
        <div className="mt-auto flex gap-2 pt-6">
          <a href={camera.sourceUrl} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2" style={{ backgroundColor: tokens.color.accent, color: tokens.color.onAccent }}>Open source <ExternalLink className="h-4 w-4" /></a>
          <button type="button" aria-label="Reload camera feed" title="Reload feed" onClick={() => { setLoaded(false); setEmbedFailed(false); setReloadKey((key) => key + 1) }} className="cursor-pointer rounded-lg border px-3 transition-opacity hover:opacity-70" style={{ borderColor: tokens.color.border }}><RefreshCw className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  )
}
