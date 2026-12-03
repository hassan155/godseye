import type { AppConfiguration, ProviderMode } from '../types'

export const CONFIGURATION_KEY = 'godseye.configuration.v1'

export const DEFAULT_CONFIGURATION: AppConfiguration = {
  onboarded: false,
  mode: 'open',
  googleKey: '',
  windyKey: '',
  showCameras: true,
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

export function validateProviderKey(key: string, provider: 'google' | 'windy'): string | null {
  const trimmed = key.trim()
  if (!trimmed) return `Enter your ${provider === 'google' ? 'Google Maps' : 'Windy Webcams'} API key.`
  if (trimmed.length < 20 || trimmed.length > 200 || /\s/.test(trimmed)) {
    return 'This does not look like a valid API key. Check for missing characters or spaces.'
  }
  return null
}

export function validateConfiguration(configuration: AppConfiguration): string | null {
  if (configuration.mode === 'google') return validateProviderKey(configuration.googleKey, 'google')
  if (configuration.windyKey) return validateProviderKey(configuration.windyKey, 'windy')
  return null
}

export function sanitizeConfiguration(value: unknown): AppConfiguration {
  if (!value || typeof value !== 'object') return DEFAULT_CONFIGURATION
  const candidate = value as Partial<AppConfiguration>
  const mode: ProviderMode = candidate.mode === 'google' ? 'google' : 'open'
  return {
    onboarded: candidate.onboarded === true,
    mode,
    googleKey: typeof candidate.googleKey === 'string' ? candidate.googleKey.trim() : '',
    windyKey: typeof candidate.windyKey === 'string' ? candidate.windyKey.trim() : '',
    showCameras: candidate.showCameras !== false,
  }
}

export function loadConfiguration(storage?: StorageLike): AppConfiguration {
  try {
    const target = storage ?? window.localStorage
    const stored = target.getItem(CONFIGURATION_KEY)
    return stored ? sanitizeConfiguration(JSON.parse(stored)) : DEFAULT_CONFIGURATION
  } catch {
    return DEFAULT_CONFIGURATION
  }
}

export function saveConfiguration(configuration: AppConfiguration, storage?: StorageLike): boolean {
  try {
    const target = storage ?? window.localStorage
    target.setItem(CONFIGURATION_KEY, JSON.stringify(sanitizeConfiguration(configuration)))
    return true
  } catch {
    return false
  }
}

export function clearConfiguration(storage?: StorageLike): boolean {
  try {
    const target = storage ?? window.localStorage
    target.removeItem(CONFIGURATION_KEY)
    return true
  } catch {
    return false
  }
}
