import React, { useState, useEffect } from 'react'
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
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FFF8E7',
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: 'linear-gradient(135deg, #1B5E20, #2E7D32)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 40,
            marginBottom: 16,
          }}
        >
          📿
        </div>
        <p style={{ fontFamily: 'Cairo, sans-serif', color: '#1A1A2E', fontWeight: 700, fontSize: 20 }}>
          عداد الأذكار
        </p>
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
