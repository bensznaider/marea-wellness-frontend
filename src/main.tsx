import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Enable reveal styles only when JavaScript runs, keeping prerendered content visible otherwise.
document.documentElement.classList.add('has-scroll-reveal')

// The dev server serves an empty root; the production build ships prerendered HTML to hydrate.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
