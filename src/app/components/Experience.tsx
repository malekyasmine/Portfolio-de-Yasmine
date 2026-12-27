import { motion } from "motion/react"
import { Briefcase, GraduationCap } from "lucide-react"
import { useLanguage } from "../i18n/LanguageProvider"

export function Experience() {
  const { t } = useLanguage()
  const experiences = [
    {
      type: "work",
      title: "Stage de recherche en IA (système agentique)",
      organization: "Argonne National Laboratory",
      period: "septembre 2026 - juin 2027",
      description: "Conception d'un système de mémoire persistante pour des agents IA collaboratifs afin d'améliorer leur apprentissage, leur continuité et leur capacité à reprendre des workflows scientifiques de longue durée.",
      achievements: [
        "Développement d'une mémoire partagée intégrant persistance et récupération de contexte.",
        "Exploitation de la provenance pour analyser les expériences et détecter les résultats non fiables.",
        "Intégration et expérimentation sur un framework multi-agents de conception moléculaire."
      ],
      skills: ["Python", "AI Agents", "LangGraph", "Redis", "Docker", "LLMs"],
    },
    {
      type: "work",
      title: "Stage Data Science",
      organization: "Algérie Télécom",
      period: "septembre 2025 - octobre 2025",
      description: "Développement de modèles de classification pour la détection de la résiliation client. Implémentation d'un workflow ML complet en suivant la méthodologie CRISP-DM.",
      achievements: [
        "Manipulation, analyse et prétraitement d'un dataset de plus de 52k clients.",
        "Développement d'un système prédictif atteignant 88,2% d'accuracy avec XGBoost.",
        "Développement d'un outil de prise de décision avec Streamlit.",
      ],
      skills: ["Python", "Scikit-learn", "TensorFlow", "Streamlit", "Matplotlib"],
    },
  ]

  const education = [
    {
      degree: "Master et Ingénieur d'État en informatique",
      institution: "École nationale Supérieure d'Informatique (ESI)",
      period: "2022 - 2027",
      details: "Spécialisation en Systèmes Intelligents et Données",
      courses: ["Software engineering","AI automation","Deep Learning", "Computer Vision", "Optimization"],
    },
    {
      degree: "Baccalauréat scientifique",
      institution: "Lycée Raid Nahnah, Alger",
      period: "2021",
      details: "Mention Excellent",
      courses: [],
    },
  ]

  return (
    <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900" id="experience">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t("Parcours Professionnel")}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-gray-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-6 h-6" />
              {t("Expérience")}
            </h3>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8 border-l-2 border-blue-600"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-600 rounded-full" />

                  <div className="mb-2">
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {t(exp.title)}
                    </h4>
                    <div className="text-blue-600 dark:text-blue-400 font-medium">
                      {exp.organization}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                      {t(exp.period)}
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    {t(exp.description)}
                  </p>

                  <ul className="space-y-1 mb-4">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                        <span className="text-blue-600 mr-2">▸</span>
                        {t(achievement)}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-gray-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-6 h-6" />
              {t("Formation")}
            </h3>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
                >
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {t(edu.degree)}
                  </h4>
                  <div className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                    {t(edu.institution)}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-mono mb-3">
                    {t(edu.period)}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {t(edu.details)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((course, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
