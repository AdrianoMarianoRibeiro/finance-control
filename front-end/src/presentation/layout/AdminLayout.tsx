import { useTranslation } from '@/presentation/i18n/I18nProvider'
import { LanguageSwitcher } from '@/presentation/i18n/LanguageSwitcher'
import { useAppInfo } from '@/presentation/hooks/useAppInfo'
import { useState, type ReactNode } from 'react'

type Props = {
  pageTitle: string
  children: ReactNode
}

function MenuIcon() {
  return (
    <svg className="size-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
      <path
        fillRule="evenodd"
        d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function FinanceIcon() {
  return (
    <svg className="size-4 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
      <path
        fillRule="evenodd"
        d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function AdminLayout({ pageTitle, children }: Props) {
  const { t } = useTranslation()
  const { versionLabel } = useAppInfo()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const sidebarFooter = versionLabel
    ? `${t('layout.brand')} · ${versionLabel}`
    : t('layout.footer')

  return (
    <div className="min-h-screen bg-gent-bg">
      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-gent-sidebar text-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 px-5 py-4">
          <p className="text-lg font-light tracking-wide text-white">
            {t('layout.brand')}
          </p>
          <p className="mt-1 text-xs text-white/60">{t('layout.tagline')}</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">
            {t('layout.menuGeneral')}
          </p>
          <a
            href="/"
            className="flex items-center gap-3 rounded-sm bg-gent-teal px-3 py-2.5 text-sm text-white"
          >
            <FinanceIcon />
            {t('nav.finances')}
          </a>
        </nav>

        <div className="border-t border-white/10 px-5 py-4 text-xs text-white/50">
          {sidebarFooter}
        </div>
      </aside>

      <div className="lg:ml-64">
        <header className="sticky top-0 z-20 border-b border-gent-border bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-sm p-1.5 text-gent-muted hover:bg-gent-bg lg:hidden"
                onClick={() => setSidebarOpen(true)}
                aria-label={t('layout.openMenu')}
              >
                <MenuIcon />
              </button>
              <div>
                <p className="text-xs text-gent-muted">{t('layout.welcome')}</p>
                <p className="text-sm font-medium text-gent-heading">{pageTitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <LanguageSwitcher variant="topbar" />
              <div className="hidden items-center gap-2 sm:flex">
                <span className="flex size-8 items-center justify-center rounded-full bg-gent-teal text-xs font-semibold text-white">
                  FC
                </span>
                <span className="text-sm text-gent-heading">{t('layout.user')}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="text-2xl font-light text-gent-heading">{pageTitle}</h1>
            <p className="mt-1 text-sm text-gent-muted">{t('app.subtitle')}</p>
          </div>
          {children}
        </main>

        <footer className="border-t border-gent-border bg-white px-6 py-4 text-center text-xs text-gent-muted">
          {t('layout.footerCredit')}
        </footer>
      </div>
    </div>
  )
}
