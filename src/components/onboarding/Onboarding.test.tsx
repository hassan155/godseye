import { render, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Onboarding } from './Onboarding'
import { ConfigurationProvider } from '../../hooks/useConfiguration'
import { CONFIGURATION_KEY } from '../../lib/configuration'

describe('first-use onboarding', () => {
  it('launches keyless Open Earth without requiring an account', () => {
    const onComplete = vi.fn()
    const { getByRole } = render(<ConfigurationProvider><Onboarding onComplete={onComplete} /></ConfigurationProvider>)
    fireEvent.click(getByRole('button', { name: /Enter God's Eye/ }))
    expect(onComplete).toHaveBeenCalledOnce()
    expect(JSON.parse(localStorage.getItem(CONFIGURATION_KEY)!)).toMatchObject({ onboarded: true, mode: 'open', googleKey: '' })
  })

  it('requires a plausible user key only for the optional Google mode', () => {
    const { getByRole, getByLabelText } = render(<ConfigurationProvider><Onboarding onComplete={vi.fn()} /></ConfigurationProvider>)
    fireEvent.click(getByRole('button', { name: /Google Photorealistic 3D/ }))
    fireEvent.click(getByRole('button', { name: /Enter God's Eye/ }))
    expect(getByRole('alert')).toHaveTextContent('Enter your Google Maps API key.')
    fireEvent.change(getByLabelText('Google Maps API key'), { target: { value: 'a-user-owned-google-key-1234567890' } })
    fireEvent.click(getByRole('button', { name: /Enter God's Eye/ }))
    expect(JSON.parse(localStorage.getItem(CONFIGURATION_KEY)!)).toMatchObject({ mode: 'google', onboarded: true })
  })
})
