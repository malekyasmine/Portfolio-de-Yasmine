import { Fragment } from "react"
import { motion } from "motion/react"
import { useLanguage } from "../i18n/LanguageProvider"

const domains = [
  {
    title: "Agents IA & LLM",
    description: "Systèmes multi-agents, mémoire et automatisation",
  },
  {
    title: "Machine Learning",
    description: "Modèles prédictifs et analyse de données",
  },
  {
    title: "Développement Web",
    description: "Applications et interfaces avec React et Angular",
  },
]

/** Point entouré de deux traits fins : horizontal sur mobile, vertical sur ordinateur. */
function Separator() {
  return (
    <div aria-hidden="true" className="flex md:flex-col items-center justify-center gap-3">
      <span className="h-px w-12 md:h-8 md:w-px bg-white/30" />
      <span className="w-1.5 h-1.5 rounded-full bg-white" />
      <span className="h-px w-12 md:h-8 md:w-px bg-white/30" />
    </div>
  )
}

export function Domains() {
  const { t } = useLanguage()
  return (
    <section
      className="py-14 px-4 bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-700 dark:to-cyan-700"
      id="domains"
      aria-label={t("Domaines d'expertise")}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto grid gap-8 md:gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center"
      >
        {domains.map(({ title, description }, index) => (
          <Fragment key={title}>
            {index > 0 && <Separator />}
            <div className="text-center">
              <h2 className="text-2xl md:text-xl lg:text-2xl font-semibold tracking-tight text-white">
                {t(title)}
              </h2>
              <p className="max-w-64 mx-auto mt-2 text-sm md:text-base leading-relaxed text-balance text-white/90">
                {t(description)}
              </p>
            </div>
          </Fragment>
        ))}
      </motion.div>
    </section>
  )
}
