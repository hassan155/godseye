import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ConfigurationProvider } from './hooks/useConfiguration.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigurationProvider>
      <App />
    </ConfigurationProvider>
  </StrictMode>,
)
