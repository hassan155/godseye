import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Layers3, LoaderCircle, Minus, Plus, Search, Video, X } from 'lucide-react'
import { CURATED_CAMERAS } from '../data/cameras'
import { fetchWindyCameras, mergeCameras } from '../lib/cameras'
import { rankCameras } from '../lib/geo'
import { reverseGeocode } from '../lib/places'
import type { GlobeEngine } from '../lib/engine'
import { Globe } from '../components/globe/Globe'
import { Onboarding } from '../components/onboarding/Onboarding'
import { CameraPanel } from '../components/cameras/CameraPanel'
import { LocationPanel } from '../components/explorer/LocationPanel'
import { useConfiguration } from '../hooks/useConfiguration'
import { usePlaceSearch } from '../hooks/usePlaceSearch'
import { tokens } from '../tokens'
import { slideInRight } from '../animations'
import type { GlobeStatus, Place, PublicCamera } from '../types'

export function ExplorerPage() {
  const { configuration, save } = useConfiguration()
  const engineRef = useRef<GlobeEngine | null>(null)
  const [status, setStatus] = useState<GlobeStatus>('loading')
  const [degraded, setDegraded] = useState('')
  const [query, setQuery] = useState('')
  const [place, setPlace] = useState<Place | null>(null)
  const [selectedCamera, setSelectedCamera] = useState<PublicCamera | null>(null)
  const [remoteCameras, setRemoteCameras] = useState<PublicCamera[]>([])
  const [cameraLoading, setCameraLoading] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const cameras = useMemo(() => configuration.showCameras ? mergeCameras(CURATED_CAMERAS, remoteCameras) : [], [configuration.showCameras, remoteCameras])
  const { results, loading: searchLoading, error: searchError } = usePlaceSearch(query, configuration)

  const cameraRequestRef = useRef<AbortController | null>(null)
  useEffect(() => () => cameraRequestRef.current?.abort(), [])
  const choosePlace = useCallback((next: Place) => {
    setPlace(next); setSelectedCamera(null); setQuery(''); setCameraError('')
    engineRef.current?.setSelectedLocation(next)
    engineRef.current?.flyTo(next, 5000)
    cameraRequestRef.current?.abort()
    if (configuration.windyKey) {
      const controller = new AbortController()
      cameraRequestRef.current = controller
      setCameraLoading(true)
      fetchWindyCameras(next.latitude, next.longitude, configuration.windyKey, fetch, controller.signal)
        .then((nearby) => setRemoteCameras((current) => mergeCameras(current.filter((camera) => !camera.id.startsWith('windy-')), nearby)))
        .catch((error: unknown) => { if (!controller.signal.aborted) setCameraError(error instanceof Error ? error.message : 'Camera provider is unavailable.') })
        .finally(() => { if (!controller.signal.aborted) setCameraLoading(false) })
    } else setCameraLoading(false)
  }, [configuration.windyKey])
  const selectLocation = useCallback((next: Place) => {
    choosePlace(next)
    reverseGeocode(next).then((resolved) => setPlace((current) => current?.latitude === next.latitude && current.longitude === next.longitude ? resolved : current)).catch(() => undefined)
  }, [choosePlace])
  const openCamera = useCallback((camera: PublicCamera) => {
    setSelectedCamera(camera)
    setPlace(null)
    engineRef.current?.setSelectedLocation(null)
    engineRef.current?.flyTo(camera, 3000)
  }, [])
  const selectCamera = useCallback((id: string) => {
    const camera = cameras.find((entry) => entry.id === id)
    if (camera) openCamera(camera)
  }, [cameras, openCamera])
  const onDegraded = useCallback((message: string) => { setDegraded(message); setStatus('degraded') }, [])
  const onStatus = useCallback((next: GlobeStatus) => setStatus(next), [])
  const showOnboarding = !configuration.onboarded

  useEffect(() => { engineRef.current?.setCameras(cameras) }, [cameras])

  return (
    <div className="relative h-[calc(100dvh-132px)] min-h-[560px] overflow-hidden" style={{ backgroundColor: tokens.color.primary }}>
      <Globe engineRef={engineRef} mode={configuration.mode} googleKey={configuration.googleKey} cameras={cameras} selectedLocation={place} onLocationSelect={selectLocation} onCameraSelect={selectCamera} onDegraded={onDegraded} onStatus={onStatus} />
      <div className="pointer-events-none absolute inset-0">
        <div className="pointer-events-auto absolute left-4 right-4 top-4 flex items-start gap-3 sm:left-6 sm:right-auto sm:top-6 sm:w-[390px]">
          <div className="w-full overflow-hidden rounded-xl border shadow-2xl" style={{ borderColor: tokens.color.secondary, backgroundColor: tokens.color.surface }}>
            <div className="flex items-center gap-3 px-4 py-3">
              <Search className="h-4 w-4 shrink-0" style={{ color: tokens.color.mutedForeground }} />
              <label htmlFor="place-search" className="sr-only">Search for a place</label>
              <input id="place-search" type="search" role="combobox" aria-autocomplete="list" aria-expanded={query.length >= 2} aria-controls="place-results" placeholder="Search any place on Earth" value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm outline-none" style={{ color: tokens.color.cardForeground }} />
              {searchLoading ? <LoaderCircle className="h-4 w-4 animate-spin" style={{ color: tokens.color.mutedForeground }} /> : query ? <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="cursor-pointer p-1" style={{ color: tokens.color.mutedForeground }}><X className="h-4 w-4" /></button> : null}
            </div>
            {query.length >= 2 && <div id="place-results" role="listbox" className="border-t" style={{ borderColor: tokens.color.border }}>
              {results.map((result) => <button type="button" role="option" aria-selected="false" key={`${result.latitude}-${result.longitude}-${result.name}`} onClick={() => choosePlace(result)} className="block w-full cursor-pointer px-4 py-3 text-left transition-colors hover:opacity-70" style={{ color: tokens.color.cardForeground }}><span className="block text-sm font-medium">{result.name}</span><span className="mt-0.5 block truncate text-xs" style={{ color: tokens.color.mutedForeground }}>{result.subtitle}</span></button>)}
              {!searchLoading && !results.length && <p className="px-4 py-3 text-sm" style={{ color: tokens.color.mutedForeground }}>{searchError || 'No matching places found.'}</p>}
            </div>}
          </div>
        </div>
        <div className="pointer-events-auto absolute bottom-12 left-4 flex flex-col overflow-hidden rounded-xl border shadow-lg sm:left-6" style={{ borderColor: tokens.color.secondary, backgroundColor: tokens.color.primary, color: tokens.color.onPrimary }}>
          <button type="button" title="Zoom in" aria-label="Zoom in" onClick={() => engineRef.current?.zoom('in')} className="cursor-pointer p-3 transition-opacity hover:opacity-70"><Plus className="h-5 w-5" /></button>
          <button type="button" title="Zoom out" aria-label="Zoom out" onClick={() => engineRef.current?.zoom('out')} className="cursor-pointer border-t p-3 transition-opacity hover:opacity-70" style={{ borderColor: tokens.color.secondary }}><Minus className="h-5 w-5" /></button>
          <button type="button" title="Face north" aria-label="Face north" onClick={() => engineRef.current?.resetNorth()} className="cursor-pointer border-t p-3 transition-opacity hover:opacity-70" style={{ borderColor: tokens.color.secondary }}><Compass className="h-5 w-5" /></button>
          <button type="button" title="Return to world view" aria-label="Return to world view" onClick={() => engineRef.current?.home()} className="cursor-pointer border-t p-3 transition-opacity hover:opacity-70" style={{ borderColor: tokens.color.secondary }}><Layers3 className="h-5 w-5" /></button>
        </div>
        <div className="pointer-events-auto absolute bottom-12 right-4 flex items-center gap-2 rounded-full px-4 py-2 text-xs shadow-lg sm:right-6" style={{ backgroundColor: tokens.color.primary, color: tokens.color.onPrimary }}>
          <button type="button" aria-pressed={configuration.showCameras} onClick={() => save({ ...configuration, showCameras: !configuration.showCameras })} className="flex cursor-pointer items-center gap-2 transition-opacity hover:opacity-75"><Video className="h-4 w-4" />{configuration.showCameras ? `${cameras.length} public viewpoints` : 'Viewpoints hidden'}</button>
          <span className="h-3 w-px" style={{ backgroundColor: tokens.color.secondary }} /><span>{status === 'degraded' ? 'Open fallback' : configuration.mode === 'google' ? 'Google 3D + OSM' : 'Open Earth'}</span>
        </div>
        {(degraded || cameraError) && <div role="status" className="pointer-events-auto absolute left-4 top-24 max-w-sm rounded-xl p-4 text-sm shadow-xl sm:left-6 sm:top-24" style={{ backgroundColor: tokens.color.surface, color: tokens.color.cardForeground }}><button type="button" onClick={() => { setDegraded(''); setCameraError('') }} aria-label="Dismiss provider message" className="float-right cursor-pointer p-1"><X className="h-4 w-4" /></button>{degraded || cameraError}</div>}
        {cameraLoading && <p role="status" className="absolute bottom-24 left-1/2 -translate-x-1/2 rounded-full px-4 py-2 text-xs" style={{ backgroundColor: tokens.color.primary, color: tokens.color.onPrimary }}>Checking Windy for nearby public webcams…</p>}
        <AnimatePresence>
          {(selectedCamera || place) && <motion.aside {...slideInRight} className="pointer-events-auto absolute bottom-0 right-0 top-0 z-20 w-full max-w-[380px] shadow-2xl">
            {selectedCamera ? <CameraPanel key={selectedCamera.id} camera={selectedCamera} onClose={() => setSelectedCamera(null)} /> : place ? <LocationPanel place={place} cameras={rankCameras(place, cameras)} onCamera={openCamera} onClose={() => { setPlace(null); engineRef.current?.setSelectedLocation(null) }} /> : null}
          </motion.aside>}
        </AnimatePresence>
      </div>
      {showOnboarding && <Onboarding onComplete={() => undefined} />}
    </div>
  )
}

export default ExplorerPage
