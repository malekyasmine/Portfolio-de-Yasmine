import { motion } from "motion/react"
import { Bot, BrainCircuit, Code2 } from "lucide-react"

export function Domains() {
  const domains = [
    {
      icon: Bot,
      title: "Agents IA & LLM",
      description: "Systèmes multi-agents, mémoire et automatisation",
    },
    {
      icon: BrainCircuit,
      title: "Machine Learning",
      description: "Modèles prédictifs et analyse de données",
    },
    {
      icon: Code2,
      title: "Développement Web",
      description: "Applications et interfaces avec React et Angular",
    },
  ]

  return (
    <section
      className="py-16 px-4 bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-700 dark:to-cyan-700"
      id="domains"
      aria-label="Domaines d'expertise"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {domains.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <Icon className="w-10 h-10 mx-auto mb-4 text-white" aria-hidden="true" />
              <h2 className="text-2xl lg:text-3xl font-bold text-white">{title}</h2>
              <p className="text-sm md:text-base text-white/90 mt-2">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
