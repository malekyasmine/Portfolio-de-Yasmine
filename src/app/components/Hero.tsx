import { motion } from "motion/react"
import schemaAgents from "../../assets/hero/schema-agents.webp"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20 pt-24" id="hero">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 dark:from-blue-500/10 dark:to-cyan-500/10" />

      <div className="w-full max-w-5xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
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

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed text-pretty">
            Spécialisée en AI automation, je conçois des agents IA qui automatisent les tâches complexes.
            Passionnée aussi par le frontend, je crée des interfaces claires et agréables à utiliser.
          </p>

          <div className="flex justify-center md:justify-start gap-4">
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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Page de carnet scotchée, légèrement de travers */}
          <div className="relative w-full max-w-[29rem] mx-auto rotate-2">
            <img
              src={schemaAgents}
              width={1120}
              height={1240}
              alt="Croquis d'un système d'agents IA : un orchestrateur répartit une demande entre trois agents (recherche, analyse, code), reliés à une mémoire, un LLM, des documents et des outils"
              className="w-full h-auto drop-shadow-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -top-3 left-[42%] w-24 h-7 -rotate-6 bg-amber-100/60 backdrop-blur-[1px] shadow-sm"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
