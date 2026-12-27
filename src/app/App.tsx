import { LanguageProvider, useLanguage } from "./i18n/LanguageProvider"
import { ThemeProvider } from "./components/ThemeProvider"
import { ThemeToggle } from "./components/ThemeToggle"
import { ScrollToTop } from "./components/ScrollToTop"
import { Navigation } from "./components/Navigation"
import { Hero } from "./components/Hero"
import { Domains } from "./components/Domains"
import { Experience } from "./components/Experience"
import { Skills } from "./components/Skills"
import { DataVisualization } from "./components/DataVisualization"
import { Projects } from "./components/Projects"
import { Publications } from "./components/Publications"
import { Testimonials } from "./components/Testimonials"
import { Blog } from "./components/Blog"
import { CTA } from "./components/CTA"
import { Contact } from "./components/Contact"

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="py-8 text-center text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
      <p className="font-mono text-sm">{t("© 2026 - Portfolio Data Science & IA")}</p>
    </footer>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
          <Navigation />
          <ThemeToggle />
          <ScrollToTop />
          <Hero />
          <Domains />
          <Experience />
          <Skills />
          {/* <DataVisualization /> */}
          <Projects />
          {/* <Publications /> */}
          {/* <Testimonials /> */}
          <Blog />
          <CTA />
          <Contact />

          <Footer />
        </div>
      </ThemeProvider>
    </LanguageProvider>
  )
}