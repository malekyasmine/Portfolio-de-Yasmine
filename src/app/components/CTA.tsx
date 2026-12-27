import { motion } from "motion/react"
import { Download, Mail, ArrowRight } from "lucide-react"
import { useLanguage } from "../i18n/LanguageProvider"

export function CTA() {
  const { t } = useLanguage()
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-700 dark:to-cyan-700" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            {t("Travaillons Ensemble")}
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            {t("Vous recherchez une AI Engineer passionnée pour votre équipe ou votre projet ? Discutons de comment mes compétences peuvent contribuer à vos objectifs.")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold flex items-center gap-2 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <Mail className="w-5 h-5" />
              {t("Me Contacter")}
              <ArrowRight className="w-5 h-5" />
            </motion.a>

            <motion.a
  href="https://drive.google.com/file/d/1E9I9RIEynTtN-547TX9DAPhIJACz9P-0/view?usp=sharing"   // chemin vers ton fichier (public/)
  download
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors"
>
  <Download className="w-5 h-5" />
  {t("Télécharger CV")}
</motion.a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-8 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-white mb-1">100%</div>
              <div className="text-sm text-blue-100">Remote Ready</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-white mb-1">48h</div>
              <div className="text-sm text-blue-100">{t("Temps de Réponse")}</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-white mb-1">AR/FR/EN</div>
              <div className="text-sm text-blue-100">{t("Trilingue")}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
