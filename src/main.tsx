import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Order matters: main.css overrides a few animate.css rules.
import 'animate.css/animate.min.css'
import 'font-awesome/css/font-awesome.min.css'
import './styles/reset.css'
import './styles/main.css'

import App from './App.tsx'
import { greetInConsole } from './lib/consoleGreeting.ts'

greetInConsole()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
