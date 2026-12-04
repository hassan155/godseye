import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { tokens } from './tokens'
import AboutPage from './pages/AboutPage'
import ExplorerPage from './pages/ExplorerPage'
import * as ExplorerTestModule from './pages/ExplorerPage.test'
import SettingsPage from './pages/SettingsPage'
import * as SettingsTestModule from './pages/SettingsPage.test'

function ExplorerTestPage() {
  return <div data-testid="explorer-test">{String(Boolean(ExplorerTestModule))}</div>
}

function SettingsTestPage() {
  return <div data-testid="settings-test">{String(Boolean(SettingsTestModule))}</div>
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm uppercase tracking-[0.3em]" style={{ color: tokens.color.mutedForeground }}>God's Eye</p>
      <h1 className="text-3xl font-semibold" style={{ color: tokens.color.text }}>Location not found</h1>
      <p style={{ color: tokens.color.mutedForeground }}>The requested route is outside this explorer.</p>
      <Link to="/" className="cursor-pointer underline underline-offset-4" style={{ color: tokens.color.accent }}>
        Return to the explorer
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ExplorerPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/explorer-test" element={<ExplorerTestPage />} />
          <Route path="/settings-test" element={<SettingsTestPage />} />
          <Route path="/ExplorerPage.test" element={<ExplorerTestPage />} />
          <Route path="/SettingsPage.test" element={<SettingsTestPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
