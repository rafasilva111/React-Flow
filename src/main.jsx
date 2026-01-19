/**
 * @fileoverview Application entry point - initializes React and renders the main App component.
 * This file sets up the React application with StrictMode enabled for better development experience.
 * @author React Flow Project
 * @created 2026-01-18
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * Application bootstrap - Creates React root and renders the main App component.
 * Uses StrictMode to enable additional checks and warnings for development.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
