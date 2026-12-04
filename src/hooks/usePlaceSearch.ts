import { useEffect, useState } from 'react'
import { searchPlaces } from '../lib/places'
import type { AppConfiguration, Place } from '../types'

export function usePlaceSearch(query: string, configuration: AppConfiguration) {
  const [results, setResults] = useState<Place[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    if (query.trim().length < 2) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setLoading(true); setError('')
      searchPlaces(query, configuration, fetch, controller.signal).then(setResults).catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return
        setResults([]); setError(reason instanceof Error ? reason.message : 'Place search is temporarily unavailable.')
      }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    }, 450)
    return () => { controller.abort(); window.clearTimeout(timer) }
  }, [configuration, query])
  const active = query.trim().length >= 2
  return { results: active ? results : [], loading: active && loading, error: active ? error : '' }
}
