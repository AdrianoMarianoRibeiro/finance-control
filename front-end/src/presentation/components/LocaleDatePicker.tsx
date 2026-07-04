import { useTranslation } from '@/presentation/i18n/I18nProvider'
import {
  formatDateFromApi,
  getCalendarDays,
  getWeekStart,
  getWeekdayLabels,
  intlLocale,
  parseIsoDate,
  toIsoDate,
} from '@/presentation/i18n/locale-format'
import {
  gentBtnDefault,
  gentBtnPrimary,
  gentInput,
} from '@/presentation/layout/gentelella-classes'
import { useEffect, useId, useRef, useState } from 'react'

type Props = {
  value: string
  onChange: (iso: string) => void
  required?: boolean
  className?: string
}

function CalendarIcon() {
  return (
    <svg
      aria-hidden
      className="size-4 shrink-0 text-gent-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        d="M8 2v3M16 2v3M4 9h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LocaleDatePicker({
  value,
  onChange,
  required,
  className,
}: Props) {
  const { locale, t } = useTranslation()
  const listboxId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  const today = new Date()
  const parsed = parseIsoDate(value)
  const [viewYear, setViewYear] = useState(
    parsed?.year ?? today.getFullYear(),
  )
  const [viewMonth, setViewMonth] = useState(
    parsed?.month ?? today.getMonth() + 1,
  )

  useEffect(() => {
    const next = parseIsoDate(value)
    if (next) {
      setViewYear(next.year)
      setViewMonth(next.month)
    }
  }, [value])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const weekStart = getWeekStart(locale)
  const weekdayLabels = getWeekdayLabels(locale, weekStart)
  const calendarDays = getCalendarDays(viewYear, viewMonth, weekStart)
  const monthLabel = new Intl.DateTimeFormat(intlLocale(locale), {
    month: 'long',
    year: 'numeric',
  }).format(new Date(viewYear, viewMonth - 1, 1))

  const shiftMonth = (delta: number) => {
    const date = new Date(viewYear, viewMonth - 1 + delta, 1)
    setViewYear(date.getFullYear())
    setViewMonth(date.getMonth() + 1)
  }

  const selectDay = (date: Date) => {
    onChange(
      toIsoDate(date.getFullYear(), date.getMonth() + 1, date.getDate()),
    )
    setOpen(false)
  }

  const selectToday = () => {
    onChange(
      toIsoDate(
        today.getFullYear(),
        today.getMonth() + 1,
        today.getDate(),
      ),
    )
    setOpen(false)
  }

  const display = value ? formatDateFromApi(value, locale) : ''

  return (
    <div ref={containerRef} className={`relative ${className ?? ''}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={listboxId}
        className={`${gentInput} flex items-center justify-between gap-2 text-left`}
        onClick={() => setOpen((current) => !current)}
      >
        <span className={display ? 'text-gent-heading' : 'text-gent-muted'}>
          {display || t('form.datePlaceholder')}
        </span>
        <CalendarIcon />
      </button>

      {required ? <input type="hidden" value={value} required /> : null}

      {open ? (
        <div
          id={listboxId}
          role="dialog"
          aria-label={t('form.dueDate')}
          className="absolute z-50 mt-1 w-[min(100%,18rem)] rounded-sm border border-gent-border bg-white p-3 shadow-lg"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <button
              type="button"
              className={gentBtnDefault}
              aria-label={t('finances.previousMonth')}
              onClick={() => shiftMonth(-1)}
            >
              ←
            </button>
            <span className="text-sm font-medium capitalize text-gent-heading">
              {monthLabel}
            </span>
            <button
              type="button"
              className={gentBtnDefault}
              aria-label={t('finances.nextMonth')}
              onClick={() => shiftMonth(1)}
            >
              →
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 gap-0.5 text-center">
            {weekdayLabels.map((label) => (
              <span
                key={label}
                className="py-1 text-[0.65rem] font-semibold uppercase text-gent-muted"
              >
                {label.replace(/\.$/, '')}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {calendarDays.map((date) => {
              const iso = toIsoDate(
                date.getFullYear(),
                date.getMonth() + 1,
                date.getDate(),
              )
              const inMonth = date.getMonth() === viewMonth - 1
              const isSelected = value === iso
              const isToday =
                date.getFullYear() === today.getFullYear() &&
                date.getMonth() === today.getMonth() &&
                date.getDate() === today.getDate()

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => selectDay(date)}
                  className={[
                    'cursor-pointer rounded-sm py-1.5 text-sm transition-colors',
                    inMonth ? 'text-gent-heading' : 'text-gent-muted/50',
                    isSelected
                      ? 'bg-gent-teal font-semibold text-white'
                      : isToday
                        ? 'ring-1 ring-gent-teal ring-inset hover:bg-gent-bg'
                        : 'hover:bg-gent-bg',
                  ].join(' ')}
                >
                  {date.getDate()}
                </button>
              )
            })}
          </div>

          <div className="mt-3 border-t border-gent-border pt-3">
            <button
              type="button"
              className={`${gentBtnPrimary} w-full`}
              onClick={selectToday}
            >
              {t('datePicker.today')}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
