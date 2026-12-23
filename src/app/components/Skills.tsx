import { motion } from "motion/react"

export function Skills() {
  const skillCategories = [
    {
      category: "Agents IA & LLM",
      skills: ["LangGraph", "Systèmes multi-agents", "LLM", "Embeddings", "Recherche hybride"],
    },
    {
      category: "Machine Learning & Deep Learning",
      skills: ["Scikit-learn", "XGBoost", "TensorFlow", "Keras", "PyTorch", "Transformers", "CNN", "NLP"],
    },
    {
      category: "Données & Visualisation",
      skills: ["Pandas", "NumPy", "PostgreSQL", "Power BI", "D3.js", "Matplotlib", "Streamlit"],
    },
    {
      category: "Développement Web",
      skills: ["React", "Angular", "Tailwind CSS", "Vite", "HTML", "CSS"],
    },
    {
      category: "Langages",
      skills: ["Python", "SQL", "JavaScript", "TypeScript", "R"],
    },
    {
      category: "Outils",
      skills: ["Git/GitHub", "Docker", "Redis", "Jupyter", "Selenium", "Figma"],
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <h3 className="text-lg font-semibold mb-5 text-gray-900 dark:text-white">
                {category.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
