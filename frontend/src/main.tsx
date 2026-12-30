import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './lib/auth-context.tsx'
import { DemoDataProvider } from './lib/demo-data-context.tsx'
import { CurrencyProvider } from './lib/currency-context.tsx'
import { ThemeProvider } from './lib/theme-context.tsx'
import { ToastProvider } from './components/ui/toast.tsx'
import { ErrorBoundary } from './components/error-boundary.tsx'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <DemoDataProvider>
            <CurrencyProvider>
              <ToastProvider>
                <App />
              </ToastProvider>
            </CurrencyProvider>
          </DemoDataProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
)