import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import en from './locales/en.json'
import de from './locales/de.json'
import ru from './locales/ru.json'
import fr from './locales/fr.json'
import pt from './locales/pt.json'
import es from './locales/es.json'
import el from './locales/el.json'

export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'el', label: 'Ελληνικά', flag: '🇬🇷' },
] as const

export type LangCode = (typeof LANGUAGES)[number]['code']

const translations: Record<LangCode, any> = { en, de, ru, fr, pt, es, el }

interface LanguageContextValue {
  lang: LangCode
  setLang: (lang: LangCode) => void
  t: (path: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function resolve(obj: any, path: string): string {
  return path.split('.').reduce((acc, key) => acc?.[key], obj) ?? path
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    const saved = localStorage.getItem('lang') as LangCode | null
    return saved && saved in translations ? saved : 'en'
  })

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l: LangCode) => {
    setLangState(l)
    localStorage.setItem('lang', l)
  }

  const t = (path: string) => resolve(translations[lang], path)

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useT() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useT must be used within LanguageProvider')
  return ctx
}
