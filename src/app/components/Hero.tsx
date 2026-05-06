import { motion } from "motion/react"
import { Terminal } from "lucide-react"

export function Hero() {
  const codeSnippets = [
    "import numpy as np",
    "from sklearn.model_selection import train_test_split",
    "model.fit(X_train, y_train)",
    "accuracy = model.score(X_test, y_test)",
  ]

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
              Data Scientist &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400">
                AI Engineer
              </span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Spécialisée en machine learning, deep learning et analyse de données complexes.
              Passionnée par la recherche et la création de solution à fort impact.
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
            className="relative"
          >
            <div className="relative bg-gray-900 dark:bg-gray-950 rounded-xl border border-gray-700 overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-700">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center gap-2 ml-4 text-gray-400">
                  <Terminal className="w-4 h-4" />
                  <span className="text-sm font-mono">model_training.py</span>
                </div>
              </div>
              <div className="p-6 font-mono text-sm">
                {codeSnippets.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="mb-2"
                  >
                    <span className="text-gray-500 mr-4">{i + 1}</span>
                    <span className="text-cyan-400">{line}</span>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, repeat: Infinity, duration: 1 }}
                  className="inline-block w-2 h-4 bg-cyan-400 ml-1"
                />
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -z-10 top-0 right-0 w-72 h-72 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute -z-10 bottom-0 left-0 w-72 h-72 bg-cyan-500/20 dark:bg-cyan-500/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
