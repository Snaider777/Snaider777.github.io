import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'

const root = document.getElementById('root')!
const path = window.location.pathname
const app = (
  <StrictMode>
    <App initialPath={path} />
  </StrictMode>
)

// Se hidrata solo si el HTML se prerenderizó para esta misma ruta (404.html sirve rutas distintas).
if (root.dataset.path === path) hydrateRoot(root, app)
else {
  root.textContent = ''
  createRoot(root).render(app)
}
