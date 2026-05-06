import { motion } from "motion/react"

export function TechStack() {
  const technologies = [
    { name: "Python", category: "language" },
    { name: "TensorFlow", category: "framework" },
    { name: "PyTorch", category: "framework" },
    { name: "Scikit-learn", category: "library" },
    { name: "Pandas", category: "library" },
    { name: "NumPy", category: "library" },
    { name: "Git", category: "tool" },
    { name: "SQL", category: "language" },
    { name: "Jupyter", category: "tool" },
    { name: "Keras", category: "framework" },
    { name: "CUDA", category: "library" },
    { name: "Matplotlib", category: "library" },
    { name: "Streamlit", category: "library" },
  ]

  return (
    <section className="py-16 px-4 border-y border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-6">
            Technologies & Outils
          </h3>
        </motion.div>

        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: [0, -1920] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
            className="flex gap-8 items-center"
          >
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <span className="text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
