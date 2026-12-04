import { render, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LocationPanel } from './LocationPanel'
import { rankCameras } from '../../lib/geo'
import { CURATED_CAMERAS } from '../../data/cameras'

const place = { name: 'New York City', subtitle: 'New York City, United States', latitude: 40.758, longitude: -73.9855 }

describe('location panel', () => {
  it('selects a documented nearby camera without asserting it sees the pin', () => {
    const onCamera = vi.fn()
    const { getByRole } = render(<LocationPanel place={place} cameras={rankCameras(place, CURATED_CAMERAS)} onCamera={onCamera} onClose={vi.fn()} />)
    expect(getByRole('heading', { name: 'New York City' })).toBeInTheDocument()
    expect(getByRole('button', { name: /Times Square/ }).textContent).toContain('1 m away')
    fireEvent.click(getByRole('button', { name: /Times Square/ }))
    expect(onCamera).toHaveBeenCalledWith(expect.objectContaining({ id: 'earthcam-times-square' }))
  })

  it('closes the selected location', () => {
    const onClose = vi.fn()
    const { getByRole } = render(<LocationPanel place={place} cameras={[]} onCamera={vi.fn()} onClose={onClose} />)
    fireEvent.click(getByRole('button', { name: 'Close location panel' }))
    expect(onClose).toHaveBeenCalledOnce()
  })
})
