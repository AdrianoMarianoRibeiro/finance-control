import { useTranslation } from '@/presentation/i18n/I18nProvider'
import { gentBtnDefault, gentBtnPrimary } from '@/presentation/layout/gentelella-classes'
import {
  currentMonthKey,
  formatMonthLabel,
  shiftMonthKey,
} from './month-utils'

type Props = {
  monthKey: string
  onChange: (monthKey: string) => void
}

export function MonthNavigator({ monthKey, onChange }: Props) {
  const { locale, t } = useTranslation()
  const isCurrentMonth = monthKey === currentMonthKey()

  return (
    <div className="mb-5 flex flex-col gap-3 rounded-sm border border-gent-border bg-gent-bg p-3 sm:flex-row sm:items-center sm:justify-between">
      <h3 className="text-base font-normal capitalize text-gent-heading">
        {formatMonthLabel(monthKey, locale)}
      </h3>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(shiftMonthKey(monthKey, -1))}
          className={gentBtnDefault}
          aria-label={t('finances.previousMonth')}
        >
          ← {t('finances.previousMonth')}
        </button>

        {!isCurrentMonth && (
          <button
            type="button"
            onClick={() => onChange(currentMonthKey())}
            className={gentBtnPrimary}
          >
            {t('finances.currentMonth')}
          </button>
        )}

        <button
          type="button"
          onClick={() => onChange(shiftMonthKey(monthKey, 1))}
          className={gentBtnDefault}
          aria-label={t('finances.nextMonth')}
        >
          {t('finances.nextMonth')} →
        </button>
      </div>
    </div>
  )
}
