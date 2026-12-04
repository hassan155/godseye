import { render, fireEvent, waitFor } from '@testing-library/react'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import type { GlobeEngine } from '../lib/engine'
import { ExplorerPage } from './ExplorerPage'
import { ConfigurationProvider } from '../hooks/useConfiguration'
import { saveConfiguration, DEFAULT_CONFIGURATION } from '../lib/configuration'
import { CURATED_CAMERAS } from '../data/cameras'

const engine: GlobeEngine = { setCameras: vi.fn(), setSelectedLocation: vi.fn(), flyTo: vi.fn(), zoom: vi.fn(), resetNorth: vi.fn(), home: vi.fn(), destroy: vi.fn() }
let latestGlobeProps: Record<string, unknown>
vi.mock('../components/globe/Globe', () => ({ Globe: (props: Record<string, unknown>) => { latestGlobeProps = props; (props.engineRef as { current: GlobeEngine | null }).current = engine; return <div data-testid="mock-globe" /> } }))
vi.mock('../lib/places', () => ({ reverseGeocode: vi.fn().mockResolvedValue({ name: 'Selected place', latitude: 1, longitude: 2 }) }))

beforeEach(() => { vi.clearAllMocks(); saveConfiguration({ ...DEFAULT_CONFIGURATION, onboarded: true }) })

describe('explorer workflow', () => {
  it('opens a public camera, focuses its viewpoint and exposes the publisher source', async () => {
    const { getByRole } = render(<ConfigurationProvider><ExplorerPage /></ConfigurationProvider>)
    const onCameraSelect = latestGlobeProps.onCameraSelect as (id: string) => void
    fireEvent.click(getByRole('button', { name: 'Zoom in' }))
    expect(engine.zoom).toHaveBeenCalledWith('in')
    onCameraSelect(CURATED_CAMERAS[0].id)
    await waitFor(() => expect(getByRole('heading', { name: 'Times Square' })).toBeInTheDocument())
    expect(engine.flyTo).toHaveBeenCalledWith(CURATED_CAMERAS[0], 3000)
    expect(getByRole('link', { name: 'Open source' })).toHaveAttribute('href', CURATED_CAMERAS[0].sourceUrl)
  })

  it('shows first-use onboarding until a local choice is saved', () => {
    saveConfiguration(DEFAULT_CONFIGURATION)
    const { getByRole, queryByRole } = render(<ConfigurationProvider><ExplorerPage /></ConfigurationProvider>)
    expect(getByRole('heading', { name: 'Choose your view' })).toBeInTheDocument()
    fireEvent.click(getByRole('button', { name: /Enter God's Eye/ }))
    expect(queryByRole('heading', { name: 'Choose your view' })).not.toBeInTheDocument()
  })
})
