import { motion } from "motion/react"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import snnImage from "../../assets/articles/article-snn.webp"
import nasImage from "../../assets/articles/article-hw-nas.webp"
import gcpImage from "../../assets/articles/article-gcp.webp"
import { useLanguage } from "../i18n/LanguageProvider"

export function Blog() {
  const { t } = useLanguage()
  const posts = [
    {
      title: "Réseau de neurones sur GPU : parallélisation optimisée avec CUDA",
      excerpt: "Nouvelle stratégie CUDA pour un réseau à une seule couche cachée : jusqu'à 58 fois plus rapide que la version de base. Travail en équipe.",
      date: "12 février 2026", 
      readTime: "6 min",
      category: "HPC",
      image: snnImage,
      link: "https://drive.google.com/file/d/1hM5xSWYRDTNy4XZ6lwajRByg67Jdbkp-/view?usp=sharing"
    },
    {
      title: "EvoSCA-D : recherche d'architectures de CNN adaptées au matériel",
      excerpt: "Algorithme évolutionnaire multi-objectif testé sur NAS-Bench-201 : 43,3 % d'architectures évaluées en moins que NSGA-II. Travail en équipe.",
      date: "3 juin 2026",
      readTime: "8 min",
      category: "HW-NAS",
      image: nasImage,
      link: "https://drive.google.com/file/d/1KmtIpSypDl9UdToJW95gT3qK8E0r9zxC/view?usp=sharing"
    },
    {
      title: "Green ACS : coloration de graphes économe en énergie",
      excerpt: "Algorithme de colonie de fourmis : 91,9 % d'énergie en moins que la version de référence, pour 1,11 % de couleurs en plus en moyenne. Travail en équipe.",
      date: "25 mai 2026 (en cours)",
      readTime: "",
      category: "GCP",
      image: gcpImage,
      link: "https://drive.google.com/file/d/1sH4PzxdYNocqkZCmxbeupzJFSCTjEuza/view?usp=sharing"
    },
  ]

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
              <img
                src={post.image}
                alt={`${t("Première page de l'article :")} ${t(post.title)}`}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-top border-b border-gray-200 dark:border-gray-700"
              />

              <div className="p-6">
                <div className="flex items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {t(post.date)}
                  </span>
                  <span className="px-3 py-1 text-xs font-semibold whitespace-nowrap rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                    {post.category}
                  </span>
                  {/* <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span> */}
                </div>

                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {t(post.title)}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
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
