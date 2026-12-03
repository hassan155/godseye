import { describe, expect, it, vi } from 'vitest'
import {
  CONFIGURATION_KEY,
  DEFAULT_CONFIGURATION,
  clearConfiguration,
  loadConfiguration,
  sanitizeConfiguration,
  saveConfiguration,
  validateProviderKey,
} from './configuration'

describe('configuration storage', () => {
  it('returns safe defaults when storage is empty or malformed', () => {
    expect(loadConfiguration()).toEqual(DEFAULT_CONFIGURATION)
    window.localStorage.setItem(CONFIGURATION_KEY, '{broken')
    expect(loadConfiguration()).toEqual(DEFAULT_CONFIGURATION)
  })

  it('persists sanitized settings without putting keys in the URL', () => {
    const saved = saveConfiguration({ ...DEFAULT_CONFIGURATION, onboarded: true, windyKey: '  a-valid-windy-key-with-enough-characters  ' })
    expect(saved).toBe(true)
    expect(loadConfiguration().windyKey).toBe('a-valid-windy-key-with-enough-characters')
    expect(window.location.href).not.toContain('windy')
  })

  it('sanitizes untrusted stored values', () => {
    expect(sanitizeConfiguration({ onboarded: 'yes', mode: 'unknown', showCameras: 0 })).toEqual({
      ...DEFAULT_CONFIGURATION,
      showCameras: true,
    })
  })

  it('surfaces storage failures instead of claiming settings were saved', () => {
    const storage = { getItem: vi.fn(), setItem: vi.fn(() => { throw new Error('blocked') }), removeItem: vi.fn() }
    expect(saveConfiguration(DEFAULT_CONFIGURATION, storage)).toBe(false)
    expect(loadConfiguration(storage)).toEqual(DEFAULT_CONFIGURATION)
  })

  it('clears local provider settings', () => {
    saveConfiguration({ ...DEFAULT_CONFIGURATION, onboarded: true })
    expect(clearConfiguration()).toBe(true)
    expect(loadConfiguration()).toEqual(DEFAULT_CONFIGURATION)
  })
})

describe('provider key validation', () => {
  it('rejects empty, short and whitespace-containing keys', () => {
    expect(validateProviderKey('', 'google')).toMatch(/enter/i)
    expect(validateProviderKey('short', 'google')).toMatch(/valid/i)
    expect(validateProviderKey('not a key with spaces and length', 'windy')).toMatch(/valid/i)
  })

  it('accepts a plausible key for a non-empty remote configuration', () => {
    expect(validateProviderKey('a-provider-key-with-more-than-20-characters', 'google')).toBeNull()
  })
})
