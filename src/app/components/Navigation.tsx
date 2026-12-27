import { motion } from "motion/react"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { LanguageToggle } from "./LanguageToggle"
import photo from "../../assets/profile/yasmine.webp"
import { useLanguage } from "../i18n/LanguageProvider"

export function Navigation() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = ["hero", "domains", "experience", "skills", "projects", "publications", "contact"]
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen])

  const navItems = [
    { label: "Accueil", href: "#hero" },
    { label: "Parcours", href: "#experience" },
    { label: "Compétences", href: "#skills" },
    { label: "Projets", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-white/95 md:bg-white/80 dark:bg-gray-900/95 md:dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 pr-20 py-4">
        <div className="flex items-center justify-between">
          <a href="#hero" aria-label={t("Retour à l'accueil")} className="shrink-0 -my-2.5 rounded-full">
            <img
              src={photo}
              alt="Yasmine Malek"
              width={56}
              height={56}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-500/70"
            />
          </a>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.href.slice(1)
                      ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {t(item.label)}
                </a>
              ))}
            </div>

            <LanguageToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={t(menuOpen ? "Fermer le menu" : "Ouvrir le menu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="md:hidden p-2 -my-1 rounded-lg text-gray-900 dark:text-white cursor-pointer"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden flex flex-col gap-1 px-4 pb-4 pt-2 border-t border-gray-200 dark:border-gray-800"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                activeSection === item.href.slice(1)
                  ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {t(item.label)}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  )
}
