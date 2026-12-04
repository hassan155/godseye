import { createContext } from 'react'
import type { AppConfiguration } from '../types'

export type ConfigurationContextValue = {
  configuration: AppConfiguration
  save: (configuration: AppConfiguration) => boolean
  reset: () => boolean
}

export const ConfigurationContext = createContext<ConfigurationContextValue | null>(null)
