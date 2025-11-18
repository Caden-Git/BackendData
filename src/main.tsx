import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Amplify } from 'aws-amplify'
import { Authenticator } from '@aws-amplify/ui-react'
import outputs from '../amplify_outputs.json'
import '@aws-amplify/ui-react/styles.css'

// Configure Amplify
// amplify_outputs.json will be automatically generated and updated during Amplify deployment
if (outputs && outputs.version) {
  Amplify.configure(outputs)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Authenticator>
      <App />
    </Authenticator>
  </StrictMode>,
)
