import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import AboutPage from './pages/AboutPage'
import ExplorerPage from './pages/ExplorerPage'
import SettingsPage from './pages/SettingsPage'

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">God's Eye</p>
      <h1 className="text-3xl font-semibold text-white">Location not found</h1>
      <p className="text-slate-400">The requested route is outside this explorer.</p>
      <Link to="/" className="text-cyan-400 underline underline-offset-4">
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
          <Route index element={<ExplorerPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
