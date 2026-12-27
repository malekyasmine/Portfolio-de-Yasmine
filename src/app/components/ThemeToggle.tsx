import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { useLanguage } from "../i18n/LanguageProvider"

export function ThemeToggle() {
  const { t } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-10 h-10" />
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-3 right-6 z-50 p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors shadow-lg"
      aria-label={t("Changer de thème")}
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-gray-900 dark:text-gray-100" />
      ) : (
        <Moon className="w-5 h-5 text-gray-900 dark:text-gray-100" />
      )}
    </button>
  )
}
