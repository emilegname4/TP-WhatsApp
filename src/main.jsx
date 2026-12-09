import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ContactosProvider } from './context/ContactosContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ContactosProvider>
        <App />
      </ContactosProvider>
    </BrowserRouter>
  </StrictMode>,
)