import { useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { clearConfiguration, loadConfiguration, saveConfiguration } from '../lib/configuration'
import type { AppConfiguration } from '../types'
import { ConfigurationContext } from './configurationContext'

export function ConfigurationProvider({ children }: { children: ReactNode }) {
  const [configuration, setConfiguration] = useState<AppConfiguration>(() => loadConfiguration())
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === 'godseye:configuration:v1' || event.key === null) setConfiguration(loadConfiguration())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  const save = (next: AppConfiguration) => {
    if (!saveConfiguration(next)) return false
    setConfiguration(next)
    return true
  }
  const reset = () => {
    if (!clearConfiguration()) return false
    setConfiguration(loadConfiguration())
    return true
  }
  return <ConfigurationContext.Provider value={{ configuration, save, reset }}>{children}</ConfigurationContext.Provider>
}

export function useConfiguration() {
  const context = useContext(ConfigurationContext)
  if (!context) throw new Error('useConfiguration must be used within ConfigurationProvider')
  return context
}
