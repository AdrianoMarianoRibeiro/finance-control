import {
  calculateFinanceTotals,
  type Finance,
  type RepeatType,
} from '@/domain/finance/finance.types'
import { LocaleDatePicker } from '@/presentation/components/LocaleDatePicker'
import { useTranslation } from '@/presentation/i18n/I18nProvider'
import {
  formatMoneyFromApi,
  isValidIsoDate,
  isValidMoneyDisplay,
  maskMoneyInput,
  parseMoneyToApi,
} from '@/presentation/i18n/locale-format'
import {
  gentBtnDefault,
  gentBtnPrimary,
  gentInput,
  gentLabel,
  gentWell,
} from '@/presentation/layout/gentelella-classes'
import { useEffect, useMemo, useState, type FormEvent } from 'react'

export type FinanceFormValues = {
  description: string
  amount: string
  due_date: string
  repeat_type: RepeatType
  repeat_count: string
  installment_number: string
  is_paid: boolean
}

export type FinanceFormSubmitPayload = Omit<
  FinanceFormValues,
  'repeat_count' | 'installment_number'
> & {
  repeat_count: number | null
  installment_number: number | null
  total_to_pay: string
  balance_to_pay: string
}

type Props = {
  initial?: Finance | null
  submitting?: boolean
  onSubmit: (values: FinanceFormSubmitPayload) => void
  onCancel?: () => void
}

const emptyForm = (): FinanceFormValues => ({
  description: '',
  amount: '0.00',
  due_date: new Date().toISOString().slice(0, 10),
  repeat_type: 'none',
  repeat_count: '1',
  installment_number: '1',
  is_paid: false,
})

export function FinanceForm({ initial, submitting, onSubmit, onCancel }: Props) {
  const { t, locale } = useTranslation()
  const [values, setValues] = useState<FinanceFormValues>(emptyForm)
  const [amountDisplay, setAmountDisplay] = useState('')

  useEffect(() => {
    if (initial) {
      setValues({
        description: initial.description,
        amount: initial.amount,
        due_date: initial.due_date,
        repeat_type: initial.repeat_type,
        repeat_count: String(initial.repeat_count ?? 1),
        installment_number: String(initial.installment_number ?? 1),
        is_paid: initial.is_paid,
      })
      setAmountDisplay(formatMoneyFromApi(initial.amount, locale))
    } else {
      setValues(emptyForm())
      setAmountDisplay('')
    }
  }, [initial, locale])

  const totals = useMemo(
    () =>
      calculateFinanceTotals({
        amount: values.amount || '0',
        repeat_type: values.repeat_type,
        repeat_count:
          values.repeat_type === 'fixed'
            ? Number.parseInt(values.repeat_count, 10)
            : null,
        is_paid: values.is_paid,
      }),
    [values.amount, values.repeat_type, values.repeat_count, values.is_paid],
  )

  const handleAmountChange = (raw: string) => {
    if (locale === 'pt-BR') {
      const masked = maskMoneyInput(raw, locale)
      setAmountDisplay(masked)
      setValues((v) => ({ ...v, amount: parseMoneyToApi(masked, locale) }))
      return
    }

    setAmountDisplay(raw)
    setValues((v) => ({ ...v, amount: parseMoneyToApi(raw, locale) }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (!isValidMoneyDisplay(amountDisplay, locale)) return
    if (!isValidIsoDate(values.due_date)) return

    const repeat_count =
      values.repeat_type === 'fixed'
        ? Number.parseInt(values.repeat_count, 10) || null
        : values.repeat_type === 'none'
          ? null
          : null

    const installment_number =
      values.repeat_type === 'fixed'
        ? Number.parseInt(values.installment_number, 10) || 1
        : null

    onSubmit({
      ...values,
      repeat_count,
      installment_number,
      total_to_pay: totals.total_to_pay,
      balance_to_pay: totals.balance_to_pay,
    })
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <label className={gentLabel}>
        {t('form.description')}
        <input
          required
          maxLength={500}
          className={gentInput}
          value={values.description}
          onChange={(e) =>
            setValues((v) => ({ ...v, description: e.target.value }))
          }
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={gentLabel}>
          {t('form.amount')}
          <input
            required
            inputMode={locale === 'pt-BR' ? 'numeric' : 'decimal'}
            placeholder={locale === 'pt-BR' ? 'R$ 0,00' : '0.00'}
            title={t('form.amountPatternHint')}
            className={gentInput}
            value={amountDisplay}
            onChange={(e) => handleAmountChange(e.target.value)}
          />
        </label>

        <label className={gentLabel}>
          {t('form.dueDate')}
          <LocaleDatePicker
            required
            value={values.due_date}
            onChange={(due_date) => setValues((v) => ({ ...v, due_date }))}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={gentLabel}>
          {t('form.repeatType')}
          <select
            className={gentInput}
            value={values.repeat_type}
            onChange={(e) =>
              setValues((v) => ({
                ...v,
                repeat_type: e.target.value as RepeatType,
              }))
            }
          >
            <option value="none">{t('repeatType.none')}</option>
            <option value="fixed">{t('repeatType.fixed')}</option>
            <option value="forever">{t('repeatType.forever')}</option>
          </select>
        </label>

        {values.repeat_type === 'fixed' && (
          <>
            <label className={gentLabel}>
              {t('form.repeatCount')}
              <input
                required
                type="number"
                min={1}
                className={gentInput}
                value={values.repeat_count}
                onChange={(e) =>
                  setValues((v) => ({ ...v, repeat_count: e.target.value }))
                }
              />
            </label>
            <label className={gentLabel}>
              {t('form.installmentNumber')}
              <input
                required
                type="number"
                min={1}
                max={Number.parseInt(values.repeat_count, 10) || undefined}
                className={gentInput}
                value={values.installment_number}
                onChange={(e) =>
                  setValues((v) => ({
                    ...v,
                    installment_number: e.target.value,
                  }))
                }
              />
            </label>
          </>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-gent-muted">
        <input
          type="checkbox"
          className="size-4 rounded-sm border-gent-border text-gent-teal focus:ring-gent-teal"
          checked={values.is_paid}
          onChange={(e) =>
            setValues((v) => ({ ...v, is_paid: e.target.checked }))
          }
        />
        {t('form.markAsPaid')}
      </label>

      <p className={gentWell}>
        {t('form.totalToPay')}:{' '}
        <strong className="text-gent-heading">
          {formatMoneyFromApi(totals.total_to_pay, locale)}
        </strong>{' '}
        · {t('form.balanceToPay')}:{' '}
        <strong className="text-gent-heading">
          {formatMoneyFromApi(totals.balance_to_pay, locale)}
        </strong>
      </p>

      <div className="flex flex-wrap gap-2 border-t border-gent-border pt-4">
        <button type="submit" disabled={submitting} className={gentBtnPrimary}>
          {initial ? t('actions.save') : t('actions.create')}
        </button>
        {onCancel ? (
          <button type="button" onClick={onCancel} className={gentBtnDefault}>
            {t('actions.cancel')}
          </button>
        ) : null}
      </div>
    </form>
  )
}
