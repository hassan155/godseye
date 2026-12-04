import { render, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SettingsPage } from './SettingsPage'
import { ConfigurationProvider } from '../hooks/useConfiguration'
import { CONFIGURATION_KEY } from '../lib/configuration'

function renderSettings() {
  return render(
    <MemoryRouter>
      <ConfigurationProvider>
        <SettingsPage />
      </ConfigurationProvider>
    </MemoryRouter>,
  )
}

describe('settings workflow', () => {
  it('saves an optional Windy key locally and preserves keyless Earth', () => {
    const { getByLabelText, getByRole } = renderSettings()
    fireEvent.change(getByLabelText(/Windy Webcams/), { target: { value: 'a-user-owned-windy-key-1234567890' } })
    fireEvent.click(getByRole('button', { name: 'Save local settings' }))
    expect(JSON.parse(localStorage.getItem(CONFIGURATION_KEY)!)).toMatchObject({ onboarded: true, mode: 'open' })
    expect(getByRole('status')).toHaveTextContent('Settings saved locally')
  })

  it('confirms before clearing local data', () => {
    localStorage.setItem(CONFIGURATION_KEY, JSON.stringify({ onboarded: true, mode: 'open', googleKey: '', windyKey: '', showCameras: true }))
    const { getByRole } = renderSettings()
    fireEvent.click(getByRole('button', { name: 'Reset local settings' }))
    expect(localStorage.getItem(CONFIGURATION_KEY)).not.toBeNull()
    fireEvent.click(getByRole('button', { name: 'Yes, clear local data' }))
    expect(localStorage.getItem(CONFIGURATION_KEY)).toBeNull()
    expect(getByRole('link', { name: 'Open explorer' })).toBeInTheDocument()
  })
})
