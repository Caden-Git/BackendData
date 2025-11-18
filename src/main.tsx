import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Amplify } from 'aws-amplify'

// Configure Amplify if amplify_outputs.json exists
// This file will be generated automatically when you deploy the Amplify backend
try {
  // @ts-ignore - amplify_outputs.json is generated at build time
  const outputs = await import('../amplify_outputs.json')
  Amplify.configure(outputs.default || outputs)
} catch {
  // amplify_outputs.json will be generated when backend is deployed
  // App will work without it for now
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
