import type { Finance, RepeatType } from '@/domain/finance/finance.types'
import { useTranslation } from '@/presentation/i18n/I18nProvider'
import {
  formatDateFromApi,
  formatMoneyFromApi,
} from '@/presentation/i18n/locale-format'
import {
  gentBadgeDanger,
  gentBadgeSuccess,
  gentBtnSmDanger,
  gentBtnSmDefault,
  gentBtnSmSuccess,
} from '@/presentation/layout/gentelella-classes'

type Props = {
  items: Finance[]
  emptyMessage?: string
  onEdit: (finance: Finance) => void
  onDelete: (finance: Finance) => void
  onMarkPaid: (id: string) => void
  onMarkUnpaid: (id: string) => void
}

function repeatTypeKey(type: RepeatType) {
  return `repeatType.${type}` as const
}

export function FinanceList({
  items,
  emptyMessage,
  onEdit,
  onDelete,
  onMarkPaid,
  onMarkUnpaid,
}: Props) {
  const { t, locale } = useTranslation()

  if (items.length === 0) {
    return (
      <p className="text-sm text-gent-muted">
        {emptyMessage ?? t('finances.empty')}
      </p>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gent-border text-sm">
        <thead className="bg-gent-bg">
          <tr>
            <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gent-muted">
              {t('form.description')}
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gent-muted">
              {t('form.dueDate')}
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gent-muted">
              {t('form.amount')}
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gent-muted">
              {t('form.balanceToPay')}
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gent-muted">
              {t('layout.status')}
            </th>
            <th className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wide text-gent-muted">
              {t('layout.actions')}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gent-border bg-white">
          {items.map((f) => (
            <tr key={f.id} className="hover:bg-gent-bg/60">
              <td className="px-3 py-3">
                <p className="font-medium text-gent-heading">{f.description}</p>
                {f.repeat_type !== 'none' && (
                  <p className="mt-0.5 text-xs text-gent-muted">
                    {t('finances.repeat')}: {t(repeatTypeKey(f.repeat_type))}
                    {f.repeat_type === 'fixed' && f.repeat_count != null
                      ? ` · ${t('finances.installmentOf', {
                          current: f.installment_number ?? 1,
                          total: f.repeat_count,
                        })}`
                      : f.repeat_count != null
                        ? ` (${t('finances.repeatCount', { count: f.repeat_count })})`
                        : ''}
                  </p>
                )}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-gent-muted">
                {formatDateFromApi(f.due_date, locale)}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-gent-heading">
                {formatMoneyFromApi(f.amount, locale)}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-gent-muted">
                {formatMoneyFromApi(f.balance_to_pay, locale)} /{' '}
                {formatMoneyFromApi(f.total_to_pay, locale)}
              </td>
              <td className="px-3 py-3">
                <span className={f.is_paid ? gentBadgeSuccess : gentBadgeDanger}>
                  {f.is_paid ? t('status.paid') : t('status.unpaid')}
                </span>
              </td>
              <td className="px-3 py-3">
                <div className="flex flex-wrap justify-end gap-1.5">
                  <button
                    type="button"
                    className={gentBtnSmDefault}
                    onClick={() => onEdit(f)}
                  >
                    {t('actions.edit')}
                  </button>
                  {f.is_paid ? (
                    <button
                      type="button"
                      className={gentBtnSmDefault}
                      onClick={() => onMarkUnpaid(f.id)}
                    >
                      {t('actions.markUnpaid')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={gentBtnSmSuccess}
                      onClick={() => onMarkPaid(f.id)}
                    >
                      {t('actions.markPaid')}
                    </button>
                  )}
                  <button
                    type="button"
                    className={gentBtnSmDanger}
                    onClick={() => onDelete(f)}
                  >
                    {t('actions.delete')}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
