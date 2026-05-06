import { motion } from "motion/react"

export function Skills() {
  const skillCategories = [
    {
      category: "Machine Learning",
      skills: [
        { name: "Scikit-learn", level: 90 },
        { name: "TensorFlow", level: 85 },
        { name: "PyTorch", level: 80 },
      ],
    },
    {
      category: "Deep Learning",
      skills: [
        { name: "CNN", level: 85 },
        { name: "NLP", level: 80 },
        { name: "Transformers", level: 70 },
      ],
    },
    {
      category: "Data Engineering",
      skills: [
        { name: "Python", level: 80 },
        { name: "SQL", level: 92 },
        { name: "R", level: 50 },
      ],
    },
    {
      category: "Tools & Frameworks",
      skills: [
        { name: "Jupyter", level: 95 },
        { name: "Docker", level: 75 },
        { name: "Git/Github", level: 85 },
      ],
    },
  ]

  return (
    <section className="py-24 px-4" id="skills">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Expertise Technique
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
                {category.category}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.1 + i * 0.1 }}
                        className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
