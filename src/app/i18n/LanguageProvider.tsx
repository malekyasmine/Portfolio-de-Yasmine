import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { en } from "./en"

export type Language = "fr" | "en"

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  /** Traduit un texte français. Sans traduction dans en.ts, le français est affiché. */
  t: (text: string) => string
}

const STORAGE_KEY = "language"

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readStoredLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "fr"
  } catch {
    return "fr"
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readStoredLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour cette visite.
    }
  }, [language])

  const t = (text: string) => (language === "en" ? en[text] ?? text : text)

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage doit être utilisé dans LanguageProvider")
  return context
}
