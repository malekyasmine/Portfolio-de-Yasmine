import { motion } from "motion/react"
import { Github, ExternalLink, ArrowUpRight } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Prédiction de churn (Algerie Télécom)",
      description: "Développement d'un modèle prédictif utilisant XGBoost. Optimisation des hyperparamètres via GridSearchCV. Précision de 88.3% avec un recall de 72.9%.",
      metrics: [
        { label: "Accuracy", value: "88.3%" },
        { label: "Dataset", value: "52K+" },
      ],
      tags: ["Scikit-learn", "Pandas", "SMOTE", "Feature Engineering"],
      year: "2025",
      link : "https://github.com/malekyasmine/Churn-detection-project-Alg-rie-T-l-com-",
    },
    {
      title: "Outils de visualisation Healthcare",
      description: "Conception d'un tableau de bord interactif avec 4+ visualisations D3.js et cartographie géospatiale des hôpitaux. Intégration d'un filtrage croisé entre les marqueurs ArcGIS et les graphiques D3.",
      metrics: [
        { label: "Visualisations", value: "+4" },
        { label: "Dataset", value: "10K+" },
      ],
      tags: ["Javascript", "D3js", "ArcGis API", "Html"],
      year: "2025",
      link : "https://github.com/malekyasmine/Infovis-Medical-Dashboard",
    },
    {
      title: "Plateforme de Gestion des Chercheurs du Laboratoire LMCS (ESI)",
      description: "Développement du frontend d'une application web dédiée au suivi des productions scientifiques et des encadrements. Automatisation de la collecte de données bibliographiques via l'API DBLP pour centraliser les publications des membres du laboratoire.",
      metrics: [],
      tags: ["React","nodejs", "Figma", "html", "Javascript", "Css"],
      year: "2024",
      link : "",
    },
    {
      title: "Platforme Health de gestion des dossiers patients",
      description: "Réalisation du frontend d'une application de gestion hospitalière sécurisée. Interface optimisée pour la consultation et la mise à jour fluide des informations médicales.",
      metrics: [],
      tags: ["Angular", "Figma","git", "Selinium"],
      year: "2025",
      link : "https://github.com/Projet-IGL",
    },
  ]

  return (
    <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900" id="projects">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Projets Sélectionnés
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {project.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="px-4 py-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="text-2xl font-bold text-gray-900 dark:text-white font-mono">
                        {metric.value}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a href={project.link} className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:border-gray-900 dark:hover:border-gray-100 transition-colors"
                     target="_blank"
                     rel="noopener noreferrer">
                      <Github className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </a>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:border-gray-900 dark:hover:border-gray-100 transition-colors">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Détails</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
