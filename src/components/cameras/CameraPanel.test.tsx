import { render, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CameraPanel } from './CameraPanel'
import { CURATED_CAMERAS } from '../../data/cameras'

describe('public camera panel', () => {
  it('renders a publisher player with attribution and an original source link', () => {
    const { getByTitle, getByRole } = render(<CameraPanel camera={CURATED_CAMERAS[0]} onClose={vi.fn()} />)
    const frame = getByTitle('Times Square public feed')
    fireEvent.load(frame)
    expect(frame).toHaveAttribute('src', CURATED_CAMERAS[0].embedUrl)
    expect(getByRole('link', { name: 'Open source' })).toHaveAttribute('href', CURATED_CAMERAS[0].sourceUrl)
    expect(getByRole('button', { name: 'Reload camera feed' })).toBeInTheDocument()
  })

  it('offers the publisher source when no embed is available', () => {
    const camera = { ...CURATED_CAMERAS[0], embedUrl: undefined }
    const { getByText, getByRole } = render(<CameraPanel camera={camera} onClose={vi.fn()} />)
    expect(getByText(/cannot be embedded here/)).toBeInTheDocument()
    expect(getByRole('link', { name: 'Open source' })).toBeInTheDocument()
  })
})
