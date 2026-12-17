import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { StudioShell } from '../studio/react.jsx'
import './App.css'
import './suite.css'
import './reviewer.js'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StudioShell app="legal">
      <App />
    </StudioShell>
  </StrictMode>,
)
