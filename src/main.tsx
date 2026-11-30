import React from 'react'
import ReactDOM from 'react-dom/client'
import App from "./app/App"
import { initializeAnalytics } from "./lib/analytics"
import './styles/index.css'

initializeAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
