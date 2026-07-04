import { useTranslation } from '@/presentation/i18n/I18nProvider'

type Props = {
  type: 'success' | 'error'
  message: string
  onDismiss: () => void
}

function SuccessIcon() {
  return (
    <svg
      aria-hidden
      className="size-6 shrink-0 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path
        d="M20 6 9 17l-5-5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ErrorIcon() {
  return (
    <svg
      aria-hidden
      className="size-6 shrink-0 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path
        d="M18 6 6 18M6 6l12 12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Toast({ type, message, onDismiss }: Props) {
  const { t } = useTranslation()
  const isSuccess = type === 'success'

  return (
    <div
      role="alert"
      className={[
        'toast-enter flex w-[min(calc(100vw-2rem),28rem)] items-center gap-3 rounded-md px-5 py-4 shadow-2xl ring-1 ring-black/10',
        isSuccess ? 'bg-gent-teal text-white' : 'bg-red-600 text-white',
      ].join(' ')}
    >
      {isSuccess ? <SuccessIcon /> : <ErrorIcon />}
      <p className="flex-1 text-base font-medium leading-snug">{message}</p>
      <button
        type="button"
        aria-label={t('toast.dismiss')}
        className="shrink-0 rounded-sm p-1 text-lg leading-none text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        onClick={onDismiss}
      >
        ✕
      </button>
    </div>
  )
}
