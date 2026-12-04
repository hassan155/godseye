import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { GlobeEngine, GlobeEngineOptions } from '../../lib/engine'
import { createCesiumEngine } from '../../lib/cesiumEngine'
import type { Place, PublicCamera } from '../../types'
import { tokens } from '../../tokens'

type Props = Omit<GlobeEngineOptions, 'reducedMotion'> & {
  engineRef: RefObject<GlobeEngine | null>
  cameras: PublicCamera[]
  selectedLocation: Place | null
  onStatus: (status: 'loading' | 'ready' | 'degraded' | 'error') => void
}

export function Globe({ engineRef, cameras, selectedLocation, onStatus, ...options }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { mode, googleKey, onLocationSelect, onCameraSelect, onDegraded } = options
  const reducedMotion = useReducedMotion() ?? false
  const [message, setMessage] = useState('Initializing the open globe…')
  const callbacksRef = useRef({ onLocationSelect, onCameraSelect, onDegraded, onStatus })
  const markersRef = useRef({ cameras, selectedLocation })
  useEffect(() => { callbacksRef.current = { onLocationSelect, onCameraSelect, onDegraded, onStatus } }, [onLocationSelect, onCameraSelect, onDegraded, onStatus])
  useEffect(() => { markersRef.current = { cameras, selectedLocation } }, [cameras, selectedLocation])
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let disposed = false
    let activeEngine: GlobeEngine | null = null
    callbacksRef.current.onStatus('loading')
    createCesiumEngine(container, {
      mode, googleKey, reducedMotion,
      onLocationSelect: (next) => callbacksRef.current.onLocationSelect(next),
      onCameraSelect: (id) => callbacksRef.current.onCameraSelect(id),
      onDegraded: (next) => callbacksRef.current.onDegraded(next),
    }).then((engine) => {
      if (disposed) { engine.destroy(); return }
      activeEngine = engine
      engineRef.current = engine
      engine.setCameras(markersRef.current.cameras)
      engine.setSelectedLocation(markersRef.current.selectedLocation)
      setMessage('')
      callbacksRef.current.onStatus('ready')
    }).catch((error: unknown) => {
      console.error('Unable to initialize globe', error)
      if (disposed) return
      setMessage('The globe could not initialize. Check WebGL support and reload.')
      callbacksRef.current.onStatus('error')
    })
    return () => {
      disposed = true
      activeEngine?.destroy()
      engineRef.current = null
    }
  }, [engineRef, mode, googleKey, reducedMotion])
  useEffect(() => { engineRef.current?.setCameras(cameras) }, [cameras, engineRef])
  useEffect(() => { engineRef.current?.setSelectedLocation(selectedLocation) }, [engineRef, selectedLocation])
  return (
    <div className="absolute inset-0" aria-label="Interactive 3D Earth">
      <div ref={containerRef} className="godseye-globe absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-3 text-[11px]" style={{ color: tokens.color.onPrimary }}>
        <span className="rounded-full px-3 py-1" style={{ backgroundColor: tokens.color.primary }}>Drag to orbit · Scroll to zoom · Click Earth to explore</span>
      </div>
      {message && <div role="status" className="absolute inset-0 flex items-center justify-center px-6 text-center" style={{ backgroundColor: tokens.color.primary, color: tokens.color.onPrimary }}>
        <div><div className="mx-auto mb-5 h-8 w-8 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" /><p className="max-w-md text-sm">{message}</p>{message.includes('could not') && <button type="button" className="mt-5 cursor-pointer rounded-lg px-4 py-2 underline" onClick={() => window.location.reload()}>Reload explorer</button>}</div>
      </div>}
    </div>
  )
}
