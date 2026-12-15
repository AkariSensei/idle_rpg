import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')
if (!root) {
  throw new Error("L'élément #root est introuvable dans index.html")
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
