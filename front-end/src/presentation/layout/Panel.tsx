import type { ReactNode } from 'react'

type Props = {
  title: string
  children: ReactNode
  actions?: ReactNode
}

/** Gentelella x_panel equivalent. */
export function Panel({ title, children, actions }: Props) {
  return (
    <div className="mb-6 overflow-hidden rounded-sm border border-gent-border bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gent-border bg-white px-4 py-3">
        <h2 className="text-[15px] font-normal text-gent-muted">{title}</h2>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}
