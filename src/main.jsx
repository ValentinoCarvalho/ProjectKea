import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PlayMode } from './PlayMode.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PlayMode />
  </StrictMode>,
)
