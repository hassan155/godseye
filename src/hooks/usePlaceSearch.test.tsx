import { renderHook, waitFor, act } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { usePlaceSearch } from './usePlaceSearch'
import { DEFAULT_CONFIGURATION } from '../lib/configuration'

const configuration = { ...DEFAULT_CONFIGURATION, onboarded: true }

describe('place search hook', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

  it('debounces searches and returns provider results', async () => {
    vi.useFakeTimers()
    const resolvers: Array<(value: unknown) => void> = []
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolve) => resolvers.push(resolve))))
    const { result, rerender } = renderHook(({ query }) => usePlaceSearch(query, configuration), { initialProps: { query: '' } })
    act(() => { rerender({ query: 'Lo' }); rerender({ query: 'Lagos' }) })
    await act(async () => { vi.advanceTimersByTime(450) })
    expect(fetch).toHaveBeenCalledTimes(1)
    await act(async () => {
      resolvers[0]({ ok: true, status: 200, json: async () => [{ lat: '6.52', lon: '3.37', display_name: 'Lagos, Nigeria' }] })
    })
    expect(result.current.results[0].name).toBe('Lagos')
  })

  it('reports an error when the provider rejects', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network unavailable')))
    const { result } = renderHook(() => usePlaceSearch('London', configuration))
    await waitFor(() => expect(result.current.error).toBe('Network unavailable'))
    expect(result.current.loading).toBe(false)
  })
})
