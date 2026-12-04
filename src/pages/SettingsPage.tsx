import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Eye, EyeOff, RotateCcw, Save, ShieldCheck } from 'lucide-react'
import { DEFAULT_CONFIGURATION } from '../lib/configuration'
import { useConfiguration } from '../hooks/useConfiguration'
import { validateConfiguration } from '../lib/configuration'
import { tokens } from '../tokens'

export function SettingsPage() {
  const { configuration, save, reset } = useConfiguration()
  const [draft, setDraft] = useState(configuration)
  const [showGoogle, setShowGoogle] = useState(false)
  const [showWindy, setShowWindy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const submit = (event: React.FormEvent) => {
    event.preventDefault(); setMessage('')
    const validation = validateConfiguration(draft)
    if (validation) { setError(validation); return }
    if (!save({ ...draft, onboarded: true })) { setError('The browser could not save these settings. Check local-storage permissions.'); return }
    setError(''); setMessage('Settings saved locally. Return to the explorer to use the selected providers.')
  }
  const resetSettings = () => {
    if (!reset()) { setError('Local settings could not be cleared. Check browser storage permissions.'); return }
    setDraft({ ...DEFAULT_CONFIGURATION })
    setConfirmReset(false); setError(''); setMessage('Local settings cleared. First-use setup will appear in the explorer.')
  }
  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-8" style={{ backgroundColor: tokens.color.background, color: tokens.color.text }}>
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: tokens.color.accent }}>Local configuration</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight" style={{ fontFamily: tokens.font.heading }}>Make the explorer yours.</h1>
        <p className="mt-4 max-w-2xl leading-7" style={{ color: tokens.color.mutedForeground }}>Open Earth needs no key. Optional providers add detail or webcam coverage under your own accounts and quotas.</p>
        <form onSubmit={submit} className="mt-9 rounded-2xl border p-6 shadow-lg sm:p-8" style={{ backgroundColor: tokens.color.surface, borderColor: tokens.color.border }}>
          <fieldset>
            <legend className="text-lg font-semibold" style={{ fontFamily: tokens.font.heading }}>Geographic detail</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(['open', 'google'] as const).map((mode) => <button type="button" key={mode} onClick={() => setDraft({ ...draft, mode })} aria-pressed={draft.mode === mode} className="cursor-pointer rounded-xl border p-4 text-left transition-opacity hover:opacity-80" style={{ borderColor: draft.mode === mode ? tokens.color.accent : tokens.color.border, color: tokens.color.cardForeground }}><span className="font-semibold">{mode === 'open' ? 'Open Earth' : 'Google Photorealistic 3D'}</span><span className="mt-2 block text-sm leading-5" style={{ color: tokens.color.mutedForeground }}>{mode === 'open' ? 'Keyless OSM imagery and Nominatim place search.' : 'Your Google key for 3D Tiles and geocoding.'}</span></button>)}
            </div>
          </fieldset>
          {draft.mode === 'google' && <div className="mt-7">
            <label htmlFor="google-key" className="text-sm font-semibold">Google Maps API key</label>
            <div className="mt-2 flex gap-2"><input id="google-key" type={showGoogle ? 'text' : 'password'} autoComplete="off" value={draft.googleKey} onChange={(event) => setDraft({ ...draft, googleKey: event.target.value })} className="min-w-0 flex-1 rounded-lg border bg-transparent px-3 py-3 outline-none focus-visible:ring-2" style={{ borderColor: tokens.color.border }} /><button type="button" onClick={() => setShowGoogle(!showGoogle)} aria-label={showGoogle ? 'Hide Google API key' : 'Show Google API key'} className="cursor-pointer rounded-lg border px-3" style={{ borderColor: tokens.color.border }}>{showGoogle ? <EyeOff /> : <Eye />}</button></div>
            <a href="https://console.cloud.google.com/google/maps-apis/credentials" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm underline" style={{ color: tokens.color.accent }}>Google API credentials <ExternalLink className="h-3 w-3" /></a>
          </div>}
          <div className="mt-8 border-t pt-7" style={{ borderColor: tokens.color.border }}>
            <label htmlFor="windy-key" className="text-lg font-semibold" style={{ fontFamily: tokens.font.heading }}>Windy Webcams <span className="text-sm font-normal" style={{ color: tokens.color.mutedForeground }}>(optional)</span></label>
            <p className="mt-2 text-sm leading-6" style={{ color: tokens.color.mutedForeground }}>Adds up to 50 nearby API-provided webcams after you select a location. The built-in curated feeds work without this key.</p>
            <div className="mt-3 flex gap-2"><input id="windy-key" type={showWindy ? 'text' : 'password'} autoComplete="off" value={draft.windyKey} onChange={(event) => setDraft({ ...draft, windyKey: event.target.value })} className="min-w-0 flex-1 rounded-lg border bg-transparent px-3 py-3 outline-none focus-visible:ring-2" style={{ borderColor: tokens.color.border }} placeholder="Leave empty to use curated feeds only" /><button type="button" onClick={() => setShowWindy(!showWindy)} aria-label={showWindy ? 'Hide Windy API key' : 'Show Windy API key'} className="cursor-pointer rounded-lg border px-3" style={{ borderColor: tokens.color.border }}>{showWindy ? <EyeOff /> : <Eye />}</button></div>
            <a href="https://api.windy.com/keys" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm underline" style={{ color: tokens.color.accent }}>Windy API keys <ExternalLink className="h-3 w-3" /></a>
          </div>
          {error && <p role="alert" className="mt-6 rounded-lg p-3 text-sm" style={{ backgroundColor: tokens.color.destructive, color: tokens.color.onDestructive }}>{error}</p>}
          {message && <p role="status" className="mt-6 rounded-lg p-3 text-sm" style={{ backgroundColor: tokens.color.muted, color: tokens.color.text }}>{message} <Link to="/" className="font-semibold underline">Open explorer</Link></p>}
          <button type="submit" className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4" style={{ backgroundColor: tokens.color.accent, color: tokens.color.onAccent }}><Save className="h-4 w-4" />Save local settings</button>
        </form>
        <section className="mt-6 rounded-2xl border p-6 sm:p-8" style={{ backgroundColor: tokens.color.surface, borderColor: tokens.color.border }}>
          <h2 className="flex items-center gap-2 text-lg font-semibold" style={{ fontFamily: tokens.font.heading }}><ShieldCheck className="h-5 w-5" />Privacy and local data</h2>
          <p className="mt-3 text-sm leading-6" style={{ color: tokens.color.mutedForeground }}>Provider keys are stored unencrypted in this browser&apos;s localStorage so the client can call those providers. They are never put in the URL or sent to a God&apos;s Eye server, but provider requests reveal your IP and queried locations to those providers. Use a separate browser profile for sensitive keys and restrict every key at its issuer.</p>
          {!confirmReset ? <button type="button" onClick={() => setConfirmReset(true)} className="mt-5 flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-70" style={{ borderColor: tokens.color.destructive, color: tokens.color.destructive }}><RotateCcw className="h-4 w-4" />Reset local settings</button> : <div className="mt-5 flex flex-wrap items-center gap-3"><p className="w-full text-sm">Clear saved keys and return to first-use setup?</p><button type="button" onClick={resetSettings} className="cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold" style={{ backgroundColor: tokens.color.destructive, color: tokens.color.onDestructive }}>Yes, clear local data</button><button type="button" onClick={() => setConfirmReset(false)} className="cursor-pointer rounded-lg border px-4 py-2 text-sm" style={{ borderColor: tokens.color.border }}>Cancel</button></div>}
        </section>
      </div>
    </div>
  )
}

export default SettingsPage
