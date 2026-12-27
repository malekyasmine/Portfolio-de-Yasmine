import { useLanguage, type Language } from "../i18n/LanguageProvider"

const languages: { code: Language; label: string }[] = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
]

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t("Choisir la langue")}
      className="flex items-center p-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
    >
      {languages.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={label}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className={`px-2 py-1 rounded-md text-xs font-semibold uppercase transition-colors cursor-pointer ${
            language === code
              ? "bg-blue-600 text-white"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
