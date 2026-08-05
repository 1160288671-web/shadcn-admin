import { createContext, useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'
import {
  type SupportedLanguage,
  SUPPORTED_LANGUAGES,
} from '@/i18n'

const DEFAULT_LANGUAGE: SupportedLanguage = 'en'
const LANGUAGE_COOKIE_NAME = 'app-language'
const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type LanguageContextType = {
  defaultLanguage: SupportedLanguage
  language: SupportedLanguage
  setLanguage: (lang: SupportedLanguage) => void
  resetLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation()

  const [language, _setLanguage] = useState<SupportedLanguage>(() => {
    const saved = getCookie(LANGUAGE_COOKIE_NAME)
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.value === saved)) {
      return saved as SupportedLanguage
    }
    return DEFAULT_LANGUAGE
  })

  useEffect(() => {
    i18n.changeLanguage(language)
  }, [language, i18n])

  const setLanguage = (lang: SupportedLanguage) => {
    _setLanguage(lang)
    setCookie(LANGUAGE_COOKIE_NAME, lang, LANGUAGE_COOKIE_MAX_AGE)
  }

  const resetLanguage = () => {
    _setLanguage(DEFAULT_LANGUAGE)
    removeCookie(LANGUAGE_COOKIE_NAME)
  }

  return (
    <LanguageContext
      value={{
        defaultLanguage: DEFAULT_LANGUAGE,
        language,
        setLanguage,
        resetLanguage,
      }}
    >
      {children}
    </LanguageContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
