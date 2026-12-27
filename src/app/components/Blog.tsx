import { motion } from "motion/react"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { useLanguage } from "../i18n/LanguageProvider"

export function Blog() {
  const { t } = useLanguage()
  const posts = [
    {
      title: "SNN: Stratégie de parallélisation optimisée sur GPU",
      excerpt: "Conception et implémentation d'une stratégie de parallélisation CUDA avancée pour un réseau de neurones à couche cachée unique.",
      date: "12 Février 2026", 
      readTime: "6 min",
      category: "HPC",
      image: "gradient-1",
      link: "https://drive.google.com/file/d/1hM5xSWYRDTNy4XZ6lwajRByg67Jdbkp-/view?usp=sharing"
    },
    {
      title: "CNN : Recherche d'Architecture Hardware-Aware",
      excerpt: "Implémentation d'une approche hybride à base de population pour l'optimisation multi-objectif (MOO). Application au benchmark NAS-Bench-201",
      date: "3 Juin 2026",
      readTime: "8 min",
      category: "HW-NAS",
      image: "gradient-2",
      link: "https://drive.google.com/file/d/1KmtIpSypDl9UdToJW95gT3qK8E0r9zxC/view?usp=sharing"
    },
    {
      title: "GCP: Résolution du problème de coloration de graphes",
      excerpt: "Implementation et revue sur les différentes téchniques d'optimisations (B&B, heuristiques, métaheuristiques, RL) appliqué au GCP",
      date: "25 Mai 2026 (en cours)",
      readTime: "",
      category: "GCP",
      image: "gradient-3",
      link: "https://drive.google.com/file/d/1sH4PzxdYNocqkZCmxbeupzJFSCTjEuza/view?usp=sharing"
    },
  ]

  const gradients = {
    "gradient-1": "from-blue-500 to-cyan-500",
    "gradient-2": "from-purple-500 to-pink-500",
    "gradient-3": "from-orange-500 to-red-500",
  }

  return (
    <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t("Travaux & Articles")}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:border-blue-500 dark:hover:border-blue-500 transition-all cursor-pointer"
            >
              <div className={`h-48 bg-gradient-to-br ${gradients[post.image as keyof typeof gradients]} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {t(post.date)}
                  </span>
                  {/* <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span> */}
                </div>

                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {t(post.title)}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {t(post.excerpt)}
                </p>

                <a href={post.link} className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium text-sm group-hover:gap-3 transition-all"
                target="_blank"
  rel="noopener noreferrer">
                  {t("Lire l'article")}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
