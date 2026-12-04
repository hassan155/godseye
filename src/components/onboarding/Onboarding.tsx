import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Eye, Globe2, KeyRound, ShieldCheck } from 'lucide-react'
import { useConfiguration } from '../../hooks/useConfiguration'
import { fadeInUp, scaleIn } from '../../animations'
import { tokens } from '../../tokens'
import { Logo } from '../brand/Logo'
import { validateProviderKey } from '../../lib/configuration'

type Props = { onComplete: () => void }

export function Onboarding({ onComplete }: Props) {
  const { configuration, save } = useConfiguration()
  const [mode, setMode] = useState<'open' | 'google'>('open')
  const [key, setKey] = useState('')
  const [error, setError] = useState('')
  const launch = () => {
    const keyError = mode === 'google' ? validateProviderKey(key, 'google') : null
    if (keyError) { setError(keyError); return }
    const saved = save({ ...configuration, mode, googleKey: mode === 'google' ? key.trim() : '', onboarded: true })
    if (!saved) { setError('Browser storage is unavailable. Allow local storage or continue after enabling it.'); return }
    onComplete()
  }
  return (
    <motion.div {...fadeInUp} className="fixed inset-0 z-[100] overflow-y-auto" style={{ backgroundColor: tokens.color.primary, color: tokens.color.onPrimary }}>
      <div className="mx-auto grid min-h-full max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
        <section>
          <Logo />
          <div className="mt-16 max-w-xl">
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: tokens.color.onSecondary }}>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tokens.color.accent }} />
              An open window on the world
            </div>
            <h1 className="text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl" style={{ fontFamily: tokens.font.heading }}>
              See the world.<br /><span style={{ color: tokens.color.onSecondary }}>Understand the view.</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-8 opacity-80">
              Navigate a living 3D Earth, discover documented public cameras, and choose how much geographic detail you need.
            </p>
            <div className="mt-10 grid max-w-lg grid-cols-1 gap-5 text-sm sm:grid-cols-3">
              <div><Globe2 className="mb-3 h-5 w-5" /><p>Free open-data globe. No account required.</p></div>
              <div><Eye className="mb-3 h-5 w-5" /><p>Real publisher feeds, never fabricated coverage.</p></div>
              <div><ShieldCheck className="mb-3 h-5 w-5" /><p>Optional keys stay in this browser&apos;s local storage.</p></div>
            </div>
          </div>
        </section>
        <motion.section {...scaleIn} aria-labelledby="setup-title" className="border p-6 sm:p-9" style={{ backgroundColor: tokens.color.secondary, borderColor: tokens.color.mutedForeground, borderRadius: '24px' }}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-70">Your explorer, your providers</p>
          <h2 id="setup-title" className="mt-3 text-2xl font-semibold" style={{ fontFamily: tokens.font.heading }}>Choose your view</h2>
          <div className="mt-7 space-y-3">
            {(['open', 'google'] as const).map((option) => (
              <button key={option} type="button" onClick={() => { setMode(option); setError('') }} aria-pressed={mode === option} className="w-full cursor-pointer border p-5 text-left transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2" style={{ borderColor: mode === option ? tokens.color.onAccent : tokens.color.mutedForeground, backgroundColor: mode === option ? tokens.color.primary : tokens.color.secondary, borderRadius: tokens.radius.md }}>
                <span className="flex items-start gap-4">
                  {option === 'open' ? <Globe2 className="mt-1 h-5 w-5 shrink-0" /> : <KeyRound className="mt-1 h-5 w-5 shrink-0" />}
                  <span><span className="block font-semibold">{option === 'open' ? 'Open Earth · recommended' : 'Google Photorealistic 3D'}</span>
                    <span className="mt-1 block text-sm leading-6 opacity-75">{option === 'open' ? 'Keyless OpenStreetMap imagery and place search. Building geometry is not included in this mode.' : 'Your Google Maps key enables Google 3D Tiles and place geocoding, subject to Google quotas and terms.'}</span></span>
                </span>
              </button>
            ))}
          </div>
          {mode === 'google' && <div className="mt-6">
            <label htmlFor="onboarding-key" className="text-sm font-medium">Google Maps API key</label>
            <input id="onboarding-key" type="password" autoComplete="off" value={key} onChange={(event) => setKey(event.target.value)} className="mt-2 w-full rounded-lg border bg-transparent px-4 py-3 outline-none focus-visible:ring-2" style={{ borderColor: tokens.color.mutedForeground }} placeholder="Paste your own key" />
            <a className="mt-3 inline-flex items-center gap-1.5 text-sm underline" href="https://console.cloud.google.com/google/maps-apis/credentials" target="_blank" rel="noreferrer">Create a Google Maps key <ExternalLink className="h-3.5 w-3.5" /></a>
            <p className="mt-2 text-xs leading-5 opacity-70">Enable Map Tiles API and Geocoding API. Restrict the key to your deployment origin and required APIs. Charges depend on your Google account.</p>
          </div>}
          {error && <p role="alert" className="mt-5 text-sm" style={{ color: tokens.color.onDestructive, backgroundColor: tokens.color.destructive, padding: '12px', borderRadius: tokens.radius.sm }}>{error}</p>}
          <button type="button" onClick={launch} className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-4 font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4" style={{ backgroundColor: tokens.color.accent, color: tokens.color.onAccent }}>
            Enter God&apos;s Eye <ArrowRight className="h-5 w-5" />
          </button>
          <p className="mt-5 text-center text-xs leading-5 opacity-60">Public viewpoints are approximate. Availability belongs to each feed publisher. You can change providers later in Settings.</p>
        </motion.section>
      </div>
    </motion.div>
  )
}
