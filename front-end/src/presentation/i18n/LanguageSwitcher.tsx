import { SUPPORTED_LOCALES, type Locale } from './translations'
import { useTranslation } from './I18nProvider'

const localeLabels: Record<Locale, 'language.en' | 'language.ptBR'> = {
  en: 'language.en',
  'pt-BR': 'language.ptBR',
}

type Props = {
  variant?: 'default' | 'topbar'
}

export function LanguageSwitcher({ variant = 'default' }: Props) {
  const { locale, setLocale, t } = useTranslation()

  if (variant === 'topbar') {
    return (
      <select
        id="locale-select"
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        aria-label={t('language.label')}
        className="rounded-sm border border-gent-border bg-white px-2 py-1.5 text-xs text-gent-heading focus:border-gent-teal focus:outline-none focus:ring-1 focus:ring-gent-teal"
      >
        {SUPPORTED_LOCALES.map((code) => (
          <option key={code} value={code}>
            {t(localeLabels[code])}
          </option>
        ))}
      </select>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="locale-select" className="text-sm text-gent-muted">
        {t('language.label')}
      </label>
      <select
        id="locale-select"
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="rounded-sm border border-gent-border bg-white px-2.5 py-1.5 text-sm text-gent-heading focus:border-gent-teal focus:outline-none focus:ring-1 focus:ring-gent-teal"
      >
        {SUPPORTED_LOCALES.map((code) => (
          <option key={code} value={code}>
            {t(localeLabels[code])}
          </option>
        ))}
      </select>
    </div>
  )
}
