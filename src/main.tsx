import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Apply dark mode from localStorage before first paint to avoid flash
try {
  const settings = JSON.parse(localStorage.getItem('ct_settings') || '{}');
  if (settings.darkMode) document.documentElement.classList.add('dark');
} catch { /* ignore */ }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
