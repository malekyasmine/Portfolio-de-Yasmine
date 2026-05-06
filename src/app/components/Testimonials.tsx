import { motion } from "motion/react"
import { Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Dr. Marie Dubois",
      role: "Directrice de Recherche",
      company: "Laboratoire d'IA",
      content: "Une étudiante exceptionnelle avec une compréhension profonde des algorithmes de ML. Ses contributions à nos projets de recherche ont été remarquables.",
      avatar: "MD",
    },
    {
      name: "Jean Martin",
      role: "Lead Data Scientist",
      company: "TechCorp Analytics",
      content: "Capacité impressionnante à transformer des problèmes complexes en solutions élégantes. Son travail sur la détection de fraude a dépassé nos attentes.",
      avatar: "JM",
    },
    {
      name: "Sophie Laurent",
      role: "ML Engineer",
      company: "DataVision AI",
      content: "Compétences techniques solides et excellente capacité de communication. Elle a rapidement maîtrisé notre stack technologique et contribué significativement.",
      avatar: "SL",
    },
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Recommandations
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 relative"
            >
              <Quote className="w-10 h-10 text-blue-600/20 dark:text-blue-400/20 absolute top-4 right-4" />

              <div className="mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold mb-3">
                  {testimonial.avatar}
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  {testimonial.role}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {testimonial.company}
                </p>
              </div>

              <p className="text-gray-600 dark:text-gray-400 italic text-sm leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
