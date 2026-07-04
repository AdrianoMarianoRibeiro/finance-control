import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { Toast } from './Toast'

type ToastType = 'success' | 'error'

type ToastItem = {
  id: number
  type: ToastType
  message: string
}

type ToastContextValue = {
  showSuccess: (message: string) => void
  showError: (message: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const TOAST_DURATION_MS = 6000

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [mounted, setMounted] = useState(false)
  const nextId = useRef(0)
  const timers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map())

  useEffect(() => {
    setMounted(true)
  }, [])

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const push = useCallback(
    (type: ToastType, message: string) => {
      const id = ++nextId.current
      setToasts((current) => [...current, { id, type, message }])

      const timer = setTimeout(() => dismiss(id), TOAST_DURATION_MS)
      timers.current.set(id, timer)
    },
    [dismiss],
  )

  const showSuccess = useCallback(
    (message: string) => push('success', message),
    [push],
  )

  const showError = useCallback(
    (message: string) => push('error', message),
    [push],
  )

  const value = useMemo(
    () => ({ showSuccess, showError }),
    [showSuccess, showError],
  )

  const toastPortal =
    mounted && toasts.length > 0
      ? createPortal(
          <div
            aria-live="assertive"
            aria-relevant="additions"
            className="pointer-events-none fixed top-4 left-1/2 z-[9999] flex w-full max-w-none -translate-x-1/2 flex-col items-center gap-3 px-4"
          >
            {toasts.map((toast) => (
              <div key={toast.id} className="pointer-events-auto">
                <Toast
                  type={toast.type}
                  message={toast.message}
                  onDismiss={() => dismiss(toast.id)}
                />
              </div>
            ))}
          </div>,
          document.body,
        )
      : null

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toastPortal}
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}
