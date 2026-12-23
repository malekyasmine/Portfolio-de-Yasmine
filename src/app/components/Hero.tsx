import { motion } from "motion/react"
import portrait from "../../assets/hero/portrait.webp"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20 pt-24" id="hero">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 dark:from-blue-500/10 dark:to-cyan-500/10" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 dark:bg-blue-500/20 border border-blue-500/20 rounded-full mb-6">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-sm text-blue-600 dark:text-blue-400 font-mono">Disponible pour des opportunités</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white tracking-tight">
              Hi, i'm Yasmine<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400">
                AI Engineer
              </span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Spécialisée en AI automation, je conçois des agents IA qui automatisent les tâches complexes.
              Passionnée aussi par le frontend, je crée des interfaces claires et agréables à utiliser.
            </p>

            <div className="flex gap-4">
              <a href="#projects" className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:opacity-90 transition-opacity font-medium inline-flex items-center gap-2">
                Voir mes projets
                <span className="text-lg">→</span>
              </a>
              <a href="#contact" className="px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium">
                Contact
              </a>
            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            {/* Halo derrière la silhouette */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/4 mx-auto w-72 h-72 md:w-96 md:h-96 bg-blue-500/25 dark:bg-blue-500/30 rounded-full blur-3xl"
            />
            <div className="neon-portrait relative">
              <img
                src={portrait}
                alt="Portrait de démonstration"
                className="w-auto h-[24rem] md:h-[30rem] lg:h-[34rem] max-w-full object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
