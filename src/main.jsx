import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './css/variable.css';
import './css/global.css';
import './index.css'
import 'aos/dist/aos.css';
import AOS from 'aos';
import App from './App.jsx'

// Initialize AOS globally
AOS.init({
  duration: 700,
  once: true,
  easing: 'ease-out-cubic',
  offset: 60,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
