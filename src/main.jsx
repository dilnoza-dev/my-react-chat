import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
// O'rnatish hodisasini React ishga tushishidan oldin ushlab qolish uchun
import './pwa/installPrompt.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
