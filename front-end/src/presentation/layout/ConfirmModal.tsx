import { useEffect } from 'react'
import {
  gentBtnDefault,
  gentBtnPrimary,
} from './gentelella-classes'

type Props = {
  open: boolean
  title: string
  message: string
  confirmLabel: string
  cancelLabel: string
  variant?: 'danger' | 'primary'
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  variant = 'primary',
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onCancel])

  if (!open) return null

  const confirmClass =
    variant === 'danger'
      ? 'cursor-pointer rounded-sm border border-red-700 bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60'
      : gentBtnPrimary

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-message"
    >
      <button
        type="button"
        className="absolute inset-0 bg-gent-sidebar/70 backdrop-blur-[1px]"
        aria-label={cancelLabel}
        onClick={onCancel}
      />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-sm border border-gent-border bg-white shadow-xl">
        <div className="border-b border-gent-border px-5 py-4">
          <h3
            id="confirm-modal-title"
            className="text-base font-normal text-gent-heading"
          >
            {title}
          </h3>
        </div>

        <div className="px-5 py-4">
          <p id="confirm-modal-message" className="text-sm leading-relaxed text-gent-muted">
            {message}
          </p>
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-gent-border bg-gent-bg px-5 py-4">
          <button
            type="button"
            className={gentBtnDefault}
            disabled={loading}
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={confirmClass}
            disabled={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
