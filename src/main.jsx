import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './dark-mode.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { ResumeProvider } from './context/ResumeContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ResumeProvider>
        <App />
      </ResumeProvider>
    </AuthProvider>
  </StrictMode>,
)
