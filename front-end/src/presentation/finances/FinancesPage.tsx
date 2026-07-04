import type { FinanceRepository } from '@/domain/finance/finance.repository'
import type { Finance } from '@/domain/finance/finance.types'
import { isFinanceErrorKey } from '@/presentation/i18n/error-keys'
import { useTranslation } from '@/presentation/i18n/I18nProvider'
import type { TranslationKey } from '@/presentation/i18n/translations'
import { ConfirmModal } from '@/presentation/layout/ConfirmModal'
import { gentAlertDanger } from '@/presentation/layout/gentelella-classes'
import { Panel } from '@/presentation/layout/Panel'
import { useToast } from '@/presentation/layout/ToastProvider'
import { useMemo, useState } from 'react'
import { FinanceForm } from './FinanceForm'
import { FinanceList } from './FinanceList'
import { useFinances } from './hooks/useFinances'
import { MonthNavigator } from './MonthNavigator'
import {
  currentMonthKey,
  filterFinancesByMonth,
  getMonthKey,
} from './month-utils'

type Props = {
  repository: FinanceRepository
}

export function FinancesPage({ repository }: Props) {
  const { t } = useTranslation()
  const { showSuccess, showError } = useToast()
  const { items, loading, error, create, update, remove, markPaid, markUnpaid } =
    useFinances(repository)
  const [editing, setEditing] = useState<Finance | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey)
  const [deleteTarget, setDeleteTarget] = useState<Finance | null>(null)
  const [deleting, setDeleting] = useState(false)

  const notifyResult = (ok: boolean, successKey: TranslationKey) => {
    if (ok) showSuccess(t(successKey))
    else showError(t('errors.operationFailed'))
  }

  const monthlyItems = useMemo(
    () => filterFinancesByMonth(items, selectedMonth),
    [items, selectedMonth],
  )

  const errorMessage =
    error && isFinanceErrorKey(error) ? t(`errors.${error}`) : error

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return

    setDeleting(true)
    try {
      const ok = await remove(deleteTarget.id)
      notifyResult(ok, 'toast.deleteSuccess')
      if (ok) setDeleteTarget(null)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      {errorMessage ? (
        <div className={gentAlertDanger} role="alert">
          {errorMessage}
        </div>
      ) : null}

      <Panel title={editing ? t('finances.editFinance') : t('finances.newFinance')}>
        <FinanceForm
          key={editing?.id ?? 'new'}
          initial={editing}
          submitting={submitting}
          onCancel={editing ? () => setEditing(null) : undefined}
          onSubmit={async (payload) => {
            setSubmitting(true)
            try {
              if (editing) {
                const ok = await update(editing.id, {
                  description: payload.description,
                  amount: payload.amount,
                  due_date: payload.due_date,
                  repeat_type: payload.repeat_type,
                  repeat_count: payload.repeat_count,
                  installment_number: payload.installment_number,
                  total_to_pay: payload.total_to_pay,
                  balance_to_pay: payload.balance_to_pay,
                  is_paid: payload.is_paid,
                })
                notifyResult(ok, 'toast.updateSuccess')
                if (ok) setEditing(null)
              } else {
                const ok = await create({
                  description: payload.description,
                  amount: payload.amount,
                  due_date: payload.due_date,
                  repeat_type: payload.repeat_type,
                  repeat_count: payload.repeat_count,
                  installment_number: payload.installment_number,
                  total_to_pay: payload.total_to_pay,
                  balance_to_pay: payload.balance_to_pay,
                  is_paid: payload.is_paid,
                })
                notifyResult(ok, 'toast.createSuccess')
              }
              setSelectedMonth(getMonthKey(payload.due_date))
            } finally {
              setSubmitting(false)
            }
          }}
        />
      </Panel>

      <Panel title={t('finances.allFinances')}>
        <MonthNavigator monthKey={selectedMonth} onChange={setSelectedMonth} />

        {loading ? (
          <p className="text-sm text-gent-muted">{t('finances.loading')}</p>
        ) : (
          <FinanceList
            items={monthlyItems}
            emptyMessage={t('finances.emptyMonth')}
            onEdit={setEditing}
            onDelete={setDeleteTarget}
            onMarkPaid={async (id) => {
              const ok = await markPaid(id)
              notifyResult(ok, 'toast.markPaidSuccess')
            }}
            onMarkUnpaid={async (id) => {
              const ok = await markUnpaid(id)
              notifyResult(ok, 'toast.markUnpaidSuccess')
            }}
          />
        )}
      </Panel>

      <ConfirmModal
        open={deleteTarget !== null}
        title={t('modal.deleteTitle')}
        message={
          deleteTarget
            ? t('modal.deleteMessage', { description: deleteTarget.description })
            : ''
        }
        confirmLabel={t('modal.confirmDelete')}
        cancelLabel={t('actions.cancel')}
        variant="danger"
        loading={deleting}
        onCancel={() => {
          if (!deleting) setDeleteTarget(null)
        }}
        onConfirm={() => void handleConfirmDelete()}
      />
    </>
  )
}
