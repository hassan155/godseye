import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { tokens } from './tokens'
import AboutPage from './pages/AboutPage'
import ExplorerPage from './pages/ExplorerPage'
import SettingsPage from './pages/SettingsPage'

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
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
