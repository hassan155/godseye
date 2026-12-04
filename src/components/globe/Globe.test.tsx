import { render, act, waitFor } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { Globe } from './Globe'
import { CURATED_CAMERAS } from '../../data/cameras'
import type { GlobeEngine } from '../../lib/engine'

const engine: GlobeEngine = { setCameras: vi.fn(), setSelectedLocation: vi.fn(), flyTo: vi.fn(), zoom: vi.fn(), resetNorth: vi.fn(), home: vi.fn(), destroy: vi.fn() }
const createEngine = vi.fn(() => Promise.resolve(engine))
vi.mock('../../lib/cesiumEngine', () => ({ createCesiumEngine: () => createEngine() }))
const options = { mode: 'open' as const, googleKey: '', onLocationSelect: vi.fn(), onCameraSelect: vi.fn(), onDegraded: vi.fn(), onStatus: vi.fn() }

describe('globe component', () => {
  beforeEach(() => { vi.clearAllMocks(); createEngine.mockReturnValue(Promise.resolve(engine)) })

  it('creates and disposes the engine once while markers update', async () => {
    const engineRef = createRef<GlobeEngine | null>()
    const { rerender, unmount } = render(<Globe {...options} engineRef={engineRef} cameras={CURATED_CAMERAS} selectedLocation={null} />)
    await waitFor(() => expect(engineRef.current).toBe(engine))
    expect(createEngine).toHaveBeenCalledTimes(1)
    expect(engine.setCameras).toHaveBeenCalledWith(CURATED_CAMERAS)
    rerender(<Globe {...options} engineRef={engineRef} cameras={[CURATED_CAMERAS[0]]} selectedLocation={{ name: 'Test', latitude: 1, longitude: 2 }} />)
    expect(createEngine).toHaveBeenCalledTimes(1)
    expect(engine.setCameras).toHaveBeenLastCalledWith([CURATED_CAMERAS[0]])
    expect(engine.setSelectedLocation).toHaveBeenLastCalledWith({ name: 'Test', latitude: 1, longitude: 2 })
    unmount()
    expect(engine.destroy).toHaveBeenCalledOnce()
  })

  it('reports engine initialization errors without losing the page', async () => {
    createEngine.mockRejectedValue(new Error('WebGL unavailable'))
    const { getByRole } = render(<Globe {...options} engineRef={createRef<GlobeEngine | null>()} cameras={[]} selectedLocation={null} />)
    await waitFor(() => expect(getByRole('status').textContent).toContain('globe could not initialize'))
    expect(options.onStatus).toHaveBeenLastCalledWith('error')
    act(() => { getByRole('button', { name: 'Reload explorer' }).click() })
  })
})
