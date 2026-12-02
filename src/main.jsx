import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { LanguageProvider, preloadSavedLocale } from './i18n'
import { waitForInitialCms } from './services/contentStore'
import { authApi } from './services/api'
import { clearLegacyAuthStorage } from './utils/accountManager'

function getInitialUserWithTimeout(timeoutMs = 1500) {
  clearLegacyAuthStorage()
  return Promise.race([
    authApi.getMe().catch(() => null),
    new Promise((resolve) => setTimeout(() => resolve(undefined), timeoutMs)),
  ])
}

async function bootstrap() {
  const [, , initialUser] = await Promise.all([
    waitForInitialCms(),
    preloadSavedLocale(),
    getInitialUserWithTimeout(),
  ])
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <LanguageProvider>
        <App initialUser={initialUser ?? null} shouldSyncAuth={initialUser === undefined} />
      </LanguageProvider>
    </StrictMode>,
  )
}

bootstrap()
