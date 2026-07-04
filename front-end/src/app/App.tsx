import { FinancesPage } from '@/presentation/finances/FinancesPage'
import { AdminLayout } from '@/presentation/layout/AdminLayout'
import { useTranslation } from '@/presentation/i18n/I18nProvider'
import { useFinanceRepository } from './providers'

export function App() {
  const repository = useFinanceRepository()
  const { t } = useTranslation()

  return (
    <AdminLayout pageTitle={t('app.title')}>
      <FinancesPage repository={repository} />
    </AdminLayout>
  )
}
