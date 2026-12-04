import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import PrefsToggle from './components/PrefsToggle'
import { initPrefs } from './lib/prefs'
import './index.css'

initPrefs()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <PrefsToggle />
  </StrictMode>,
)
