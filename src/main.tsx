import React, { useState, useEffect } from 'react'
import appIcon from '../assets/icon.png'
import ReactDOM from 'react-dom/client'
import App from './App'
import './i18n'
import i18n from './i18n'
import './index.css'
import { initDb } from './services/db'
import { getLanguage } from './services/db-storage'

// ─── Bootstrap: init DB then apply saved language before first render ─────────

async function bootstrap() {
  await initDb()

  // Apply persisted language preference
  try {
    const lang = await getLanguage()
    await i18n.changeLanguage(lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  } catch {
    // fall back to 'ar' (already set in i18n init)
  }
}

function Root() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    bootstrap()
      .then(() => setReady(true))
      .catch(err => {
        console.error('DB init failed:', err)
        setReady(true) // render anyway so user sees something
      })
  }, [])

  if (!ready) {
    return (
      <div
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
        }}
      >
        <img
          src={appIcon}
          alt="App Icon"
          style={{ width: 150, height: 150, objectFit: 'contain', borderRadius: 24 }}
        />
      </div>
    )
  }

  return (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<Root />)
