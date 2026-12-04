import { renderHook, act } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ReactNode } from 'react'
import { ConfigurationProvider, useConfiguration } from './useConfiguration'
import { CONFIGURATION_KEY, DEFAULT_CONFIGURATION } from '../lib/configuration'

function wrapper({ children }: { children: ReactNode }) {
  return <ConfigurationProvider>{children}</ConfigurationProvider>
}

describe('configuration state', () => {
  it('persists valid settings and resets local keys', () => {
    const { result } = renderHook(() => useConfiguration(), { wrapper })
    const next = { ...DEFAULT_CONFIGURATION, onboarded: true, windyKey: 'a-windy-key-that-is-long-enough' }
    act(() => { expect(result.current.save(next)).toBe(true) })
    expect(result.current.configuration).toEqual(next)
    expect(JSON.parse(localStorage.getItem(CONFIGURATION_KEY)!)).toEqual(next)
    act(() => { expect(result.current.reset()).toBe(true) })
    expect(result.current.configuration).toEqual(DEFAULT_CONFIGURATION)
    expect(localStorage.getItem(CONFIGURATION_KEY)).toBeNull()
  })

  it('does not change state if browser storage rejects a save', () => {
    const original = Storage.prototype.setItem
    Storage.prototype.setItem = () => { throw new Error('Storage blocked') }
    const { result } = renderHook(() => useConfiguration(), { wrapper })
    act(() => { expect(result.current.save({ ...DEFAULT_CONFIGURATION, onboarded: true })).toBe(false) })
    expect(result.current.configuration.onboarded).toBe(false)
    Storage.prototype.setItem = original
  })
})
