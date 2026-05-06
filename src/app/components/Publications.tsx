import { motion } from "motion/react"
import { FileText, Award, BookOpen, ExternalLink } from "lucide-react"

export function Publications() {
  const publications = [
    {
      title: "Deep Learning pour la Classification d'Images Médicales: Une Approche par Transfer Learning",
      authors: "Votre Nom, Dr. Smith, Dr. Johnson",
      venue: "International Conference on Machine Learning (ICML 2026)",
      year: "2026",
      type: "Conference Paper",
      abstract: "Nous proposons une nouvelle architecture CNN basée sur le transfer learning pour améliorer la précision de classification d'images médicales...",
      citations: 12,
      link: "#",
    },
    {
      title: "Optimisation des Hyperparamètres pour les Modèles de Deep Learning",
      authors: "Votre Nom, Pr. Martin",
      venue: "Journal of Artificial Intelligence Research",
      year: "2025",
      type: "Journal Article",
      abstract: "Étude comparative de différentes techniques d'optimisation bayésienne pour l'ajustement automatique des hyperparamètres...",
      citations: 8,
      link: "#",
    },
  ]

  const certifications = [
    {
      title: "TensorFlow Developer Certificate",
      issuer: "Google",
      date: "2025",
    },
    {
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI",
      date: "2025",
    },
    {
      title: "AWS Machine Learning Specialty",
      issuer: "Amazon Web Services",
      date: "2024",
    },
  ]

  return (
    <section className="py-24 px-4" id="publications">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Publications & Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Research Papers */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
              <FileText className="w-6 h-6" />
              Publications Scientifiques
            </h3>

            {publications.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {pub.title}
                    </h4>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {pub.authors}
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-blue-600 dark:text-blue-400 font-medium">
                        {pub.venue}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {pub.year}
                      </span>
                    </div>
                  </div>
                  <a
                    href={pub.link}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </a>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                  {pub.abstract}
                </p>

                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
                    {pub.type}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {pub.citations} citations
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
              <Award className="w-6 h-6" />
              Certifications
            </h3>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                        {cert.title}
                      </h4>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        {cert.issuer}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1">
                        {cert.date}
                      </div>
                    </div>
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
