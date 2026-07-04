import type { FinanceRepository } from '@/domain/finance/finance.repository'
import { FinanceHttpRepository } from '@/infrastructure/http/finance-http.repository'
import { I18nProvider } from '@/presentation/i18n/I18nProvider'
import { ToastProvider } from '@/presentation/layout/ToastProvider'
import { createContext, useContext, useMemo, type ReactNode } from 'react'

const FinanceRepositoryContext = createContext<FinanceRepository | null>(null)

export function AppProviders({ children }: { children: ReactNode }) {
  const repository = useMemo(() => new FinanceHttpRepository(), [])

  return (
    <I18nProvider>
      <ToastProvider>
        <FinanceRepositoryContext.Provider value={repository}>
          {children}
        </FinanceRepositoryContext.Provider>
      </ToastProvider>
    </I18nProvider>
  )
}

export function useFinanceRepository(): FinanceRepository {
  const ctx = useContext(FinanceRepositoryContext)
  if (!ctx) {
    throw new Error('useFinanceRepository must be used within AppProviders')
  }
  return ctx
}
