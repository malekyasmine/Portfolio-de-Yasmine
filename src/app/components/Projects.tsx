import { useState } from "react"
import { motion } from "motion/react"
import { Github, ArrowUpRight, Brain, Code2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"
import gaiedArchitecture from "../../assets/projects/gaied-architecture.webp"
import ragSchema from "../../assets/projects/rag-schema.webp"
import churnFormulaire from "../../assets/projects/churn-formulaire.webp"
import churnResultat from "../../assets/projects/churn-resultat.webp"
import churnRoc from "../../assets/projects/churn-roc.webp"
import clientTableauDeBord from "../../assets/projects/client-tableau-de-bord.webp"
import lmcsAccueil from "../../assets/projects/lmcs-accueil.webp"
import lmcsTableauDeBord from "../../assets/projects/lmcs-tableau-de-bord.webp"
import lmcsStatistiques from "../../assets/projects/lmcs-statistiques.webp"
import lmcsConnexion from "../../assets/projects/lmcs-connexion.webp"
import healthAccueil from "../../assets/projects/health-accueil.webp"
import healthDossierPatient from "../../assets/projects/health-dossier-patient.webp"
import healthAjoutDossier from "../../assets/projects/health-ajout-dossier.webp"
import healthConnexion from "../../assets/projects/health-connexion.webp"
import ecommerceAccueil from "../../assets/projects/ecommerce-accueil.webp"
import ecommerceRobes from "../../assets/projects/ecommerce-robes.webp"
import ecommerceProduit from "../../assets/projects/ecommerce-produit.webp"
import ecommerceLookbook from "../../assets/projects/ecommerce-lookbook.webp"
import healthcareAccueil from "../../assets/projects/healthcare-accueil.webp"
import healthcareResultats from "../../assets/projects/healthcare-resultats.webp"
import healthcareFacturation from "../../assets/projects/healthcare-facturation.webp"
import { useLanguage } from "../i18n/LanguageProvider"

type Screenshot = { src: string; caption: string }

type Project = {
  title: string
  description: string
  details: string
  highlights: string[]
  tags: string[]
  link?: string
  /** La première capture sert de couverture dans la box. */
  screenshots?: Screenshot[]
  /** Projet pas encore réalisé : affiche le badge « À venir ». */
  upcoming?: boolean
}

const categories: { name: string; icon: typeof Brain; projects: Project[] }[] = [
  {
    name: "AI Engineering",
    icon: Brain,
    projects: [
      {
        title: "GAIED",
        screenshots: [
          { src: gaiedArchitecture, caption: "Architecture de la mémoire et de l'agent d'analyse" },
        ],
        description:
          "Mémoire partagée et persistante pour des agents IA scientifiques, fondée sur la provenance et accompagnée d'un agent d'analyse en ligne.",
        details:
          "GAIED fait collaborer plusieurs agents LLM qui explorent l'espace chimique à la recherche de molécules à haute énergie d'ionisation. Le module pgmem leur ajoute une mémoire commune, organisée en espaces distincts et reliée en un graphe dans Redis, afin qu'ils apprennent de leurs expériences sans propager de connaissances erronées.",
        highlights: [
          "Séparation des observations, des expériences des agents, des jugements, des connaissances consolidées et des recommandations.",
          "Recherche hybride combinant mots-clés, embeddings et graphe.",
          "Agent d'analyse indépendant qui vérifie les affirmations des agents et les guide pendant l'exécution.",
          "Traçabilité de chaque interprétation jusqu'aux tâches enregistrées par Flowcept.",
        ],
        tags: ["Python", "LangGraph", "Academy", "Redis", "Flowcept", "Docker"],
        link: "https://github.com/LinaDiaf/GAIED/tree/feature/pgmem-v4",
      },
      {
        title: "Assistant RAG et automatisation IA",
        screenshots: [
          { src: ragSchema, caption: "Fonctionnement prévu" },
        ],
        upcoming: true,
        description:
          "Assistant IA qui répondra aux questions à partir de documents internes et automatisera le traitement des demandes reçues par e-mail.",
        details:
          "Ce projet combinera un système RAG et un workflow d'automatisation. Chaque demande sera classée par un agent, qui cherchera les informations utiles dans une base documentaire, puis préparera une réponse avec ses sources, à valider par une personne.",
        highlights: [
          "Indexation automatique des nouveaux documents : extraction, découpage et embeddings.",
          "Recherche hybride par mots-clés et par similarité, avec citation des sources.",
          "Agent de tri des demandes et de rédaction de réponses, avec validation humaine.",
          "Évaluation de la qualité des réponses et de la fidélité aux documents.",
        ],
        tags: ["Python", "LangGraph", "RAG", "n8n", "PostgreSQL", "FastAPI", "Docker"],
      },
      {
        title: "Prédiction de churn (Algérie Télécom)",
        screenshots: [
          { src: churnFormulaire, caption: "Formulaire de l'application" },
          { src: churnResultat, caption: "Résultat d'une prédiction" },
          { src: churnRoc, caption: "Courbe ROC du modèle XGBoost" },
        ],
        description:
          "Modèle prédictif identifiant les clients susceptibles de résilier leur abonnement, de la préparation des données à l'application de prédiction.",
        details:
          "Projet réalisé pendant mon stage chez Algérie Télécom. Il couvre un pipeline complet de classification binaire sur des classes déséquilibrées, avec une comparaison de modèles de Machine Learning et de Deep Learning.",
        highlights: [
          "Nettoyage des données, encodage des variables et suppression des colonnes révélant la réponse.",
          "Rééquilibrage des classes avec SMOTE sur le jeu d'entraînement.",
          "Comparaison de Random Forest, XGBoost, régression logistique, KNN, MLP et GRU.",
          "Modèle XGBoost final intégré dans une application Streamlit.",
        ],
        tags: ["Python", "Scikit-learn", "XGBoost", "Pandas", "SMOTE", "Streamlit"],
        link: "https://github.com/malekyasmine/Churn-detection-Algerie-Telecom",
      },
      {
        title: "Analyse du comportement client",
        screenshots: [
          { src: clientTableauDeBord, caption: "Tableau de bord Power BI" },
        ],
        description:
          "Analyse des habitudes d'achat de clients, de la préparation des données en Python au tableau de bord Power BI.",
        details:
          "Projet de Business Intelligence qui étudie les dépenses, les segments de clients, les préférences de produits et les abonnements, afin d'orienter les décisions commerciales.",
        highlights: [
          "Nettoyage des données avec Pandas et traitement des valeurs manquantes.",
          "Création de variables : tranches d'âge et fréquence d'achat.",
          "Chargement dans PostgreSQL et analyse des revenus, remises et abonnements en SQL.",
          "Segmentation des clients en nouveaux, réguliers et fidèles.",
          "Tableau de bord Power BI interactif avec filtres.",
        ],
        tags: ["Python", "Pandas", "SQL", "PostgreSQL", "Power BI"],
        link: "https://github.com/malekyasmine/Customer_Behavior_BI_Project",
      },
    ],
  },
  {
    name: "Software Development",
    icon: Code2,
    projects: [
      {
        title: "Insight LMCS",
        screenshots: [
          { src: lmcsAccueil, caption: "Page d'accueil" },
          { src: lmcsTableauDeBord, caption: "Tableau de bord" },
          { src: lmcsStatistiques, caption: "Statistiques du laboratoire" },
          { src: lmcsConnexion, caption: "Connexion" },
        ],
        description:
          "Application web de suivi des productions scientifiques et de l'encadrement des chercheurs du laboratoire LMCS (ESI).",
        details:
          "Insight LMCS centralise les chercheurs, publications, conférences et journaux, encadrements et projets du laboratoire, pour en faciliter la consultation, la mise à jour et l'analyse. J'ai travaillé sur le frontend de l'application.",
        highlights: [
          "Recherche par mot-clé et par filtres dans chaque catégorie.",
          "Espaces adaptés aux rôles : visiteur, chercheur, assistant, directeur et admin.",
          "Formulaires d'ajout et de modification des publications, projets et encadrements.",
          "Tableau de bord pour la gestion des utilisateurs et des données du laboratoire.",
        ],
        tags: ["React", "Vite", "React Router", "JavaScript", "CSS", "Figma"],
        link: "https://github.com/malekyasmine/insight-lmcs",
      },
      {
        title: "Plateforme Health",
        screenshots: [
          { src: healthAccueil, caption: "Page d'accueil" },
          { src: healthDossierPatient, caption: "Dossier patient (données fictives)" },
          { src: healthAjoutDossier, caption: "Ajout d'un dossier patient" },
          { src: healthConnexion, caption: "Connexion" },
        ],
        description:
          "Plateforme de gestion des dossiers patients informatisés, facilitant les échanges entre le personnel médical et les patients.",
        details:
          "Application hospitalière composée d'un frontend Angular et d'un backend Django. J'ai réalisé le frontend, avec une interface pensée pour consulter et mettre à jour facilement les informations médicales.",
        highlights: [
          "Espaces dédiés aux médecins, infirmiers, laborantins, radiologues, patients et administrateurs.",
          "Gestion des consultations, ordonnances, soins et bilans biologiques et radiologiques.",
          "Recherche d'un dossier patient par QR code.",
          "Tests fonctionnels avec Selenium.",
        ],
        tags: ["Angular", "TypeScript", "Tailwind CSS", "Django", "Selenium", "Figma"],
        link: "https://github.com/Projet-IGL",
      },
      {
        title: "E-commerce",
        screenshots: [
          { src: ecommerceAccueil, caption: "Page d'accueil" },
          { src: ecommerceRobes, caption: "Boutique avec filtres" },
          { src: ecommerceProduit, caption: "Fiche produit" },
          { src: ecommerceLookbook, caption: "Lookbook" },
        ],
        description:
          "Site de vente en ligne de vêtements pour femme, du catalogue jusqu'à la commande.",
        details:
          "Interface e-commerce au style éditorial et épuré, conçue pour une boutique de mode féminine : robes, ensembles, chemises et pantalons.",
        highlights: [
          "Boutique avec catégories, filtres, recherche et aperçu rapide des produits.",
          "Panier et liste de favoris conservés entre les visites.",
          "Parcours de commande avec informations de livraison et récapitulatif.",
          "Lookbook et navigation adaptée au mobile.",
        ],
        tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      },
      {
        title: "Outils de visualisation Healthcare",
        screenshots: [
          { src: healthcareAccueil, caption: "Indicateurs et filtres" },
          { src: healthcareResultats, caption: "Résultats de tests et démographie" },
          { src: healthcareFacturation, caption: "Facturation, corrélations et durées de séjour" },
        ],
        description:
          "Tableau de bord interactif pour l'analyse de données médicales, avec visualisations D3.js et cartographie des hôpitaux.",
        details:
          "Outil d'analyse visuelle construit sur des données de santé synthétiques. Il permet d'explorer les admissions, les pathologies et les durées de séjour à travers des graphiques reliés à une carte.",
        highlights: [
          "Filtres par hôpital, pathologie, tranche d'âge, genre et type d'admission.",
          "Filtrage croisé entre les marqueurs ArcGIS et les graphiques D3.js.",
          "Matrice de corrélation, durées de séjour par pathologie et répartition des admissions.",
        ],
        tags: ["JavaScript", "D3.js", "ArcGIS API", "HTML", "CSS"],
        link: "https://github.com/malekyasmine/Infovis-Medical-Dashboard",
      },
    ],
  },
]

function UpcomingBadge() {
  const { t } = useLanguage()
  return (
    <span className="self-start px-3 py-1 text-xs font-medium rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
      {t("À venir")}
    </span>
  )
}

function Tags({ tags, small = false }: { tags: string[]; small?: boolean }) {
  return (
    <div className={`flex flex-wrap ${small ? "gap-1.5" : "gap-2"}`}>
      {tags.map((tag) => (
        <span
          key={tag}
          className={`${small ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"} bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md font-mono`}
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function Gallery({ title, screenshots }: { title: string; screenshots: Screenshot[] }) {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(screenshots[0])

  return (
    <div className="min-w-0">
      <figure>
        <img
          src={current.src}
          alt={`${title} - ${t(current.caption)}`}
          className="w-full aspect-video object-contain rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900"
        />
        <figcaption className="mt-2 text-sm text-center text-gray-600 dark:text-gray-400">
          {t(current.caption)}
        </figcaption>
      </figure>
      {screenshots.length > 1 && (
        <div className="grid grid-cols-4 gap-2 mt-3">
          {screenshots.map((screenshot) => (
            <button
              key={screenshot.src}
              type="button"
              onClick={() => setCurrent(screenshot)}
              aria-label={`${t("Afficher :")} ${t(screenshot.caption)}`}
              aria-pressed={screenshot === current}
              className={`rounded-md overflow-hidden border-2 transition-colors cursor-pointer ${
                screenshot === current ? "border-blue-600" : "border-transparent hover:border-blue-400"
              }`}
            >
              <img src={screenshot.src} alt="" className="w-full aspect-video object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function Projects() {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [selected, setSelected] = useState<Project | null>(null)
  const [open, setOpen] = useState(false)

  // `selected` is kept on close so the content stays visible during the exit animation.
  const showDetails = (project: Project) => {
    setSelected(project)
    setOpen(true)
  }

  return (
    <section className="pt-24 pb-12 px-4 bg-gray-50 dark:bg-gray-900" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              {t("Projets Sélectionnés")}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
          </motion.div>

          <div className="flex flex-wrap gap-3" role="group" aria-label={t("Filtrer les projets par catégorie")}>
            {categories.map((category) => {
              const Icon = category.icon
              const isActive = category === activeCategory
              return (
                <button
                  key={category.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-500 dark:hover:border-blue-500"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {category.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {activeCategory.projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col gap-4 p-4 lg:p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
                {project.screenshots && (
                  <img
                    src={project.screenshots[0].src}
                    alt={`${t("Aperçu de")} ${t(project.title)}`}
                    loading="lazy"
                    className="w-full lg:w-[46%] shrink-0 self-start aspect-video object-cover object-top rounded-lg border border-gray-200 dark:border-gray-700"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-snug mb-1.5 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {t(project.title)}
                  </h3>
                  {project.upcoming && (
                    <div className="flex mb-1.5">
                      <UpcomingBadge />
                    </div>
                  )}
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {t(project.description)}
                  </p>
                </div>
              </div>

              <div className="flex items-end justify-between gap-4 mt-auto">
                <Tags tags={project.tags} small />
                <div className="flex shrink-0 gap-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("Code source sur GitHub :")} ${t(project.title)}`}
                      className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:border-gray-900 dark:hover:border-gray-100 transition-colors"
                    >
                      <Github className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => showDetails(project)}
                    aria-haspopup="dialog"
                    aria-label={`${t("Détails de")} ${t(project.title)}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 hover:border-gray-900 dark:hover:border-gray-100 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t("Détails")}</span>
                    <ArrowUpRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        {selected && (
          <DialogContent className="max-h-[85vh] overflow-y-auto gap-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 md:p-8 sm:max-w-2xl">
            <DialogHeader className="text-left">
              <DialogTitle className="pr-8 text-2xl leading-tight font-bold text-gray-900 dark:text-white">
                {t(selected.title)}
              </DialogTitle>
              {selected.upcoming && <UpcomingBadge />}
              <DialogDescription className="text-base leading-relaxed text-gray-600 dark:text-gray-400">
                {t(selected.details)}
              </DialogDescription>
            </DialogHeader>

            {selected.screenshots && (
              <Gallery key={selected.title} title={t(selected.title)} screenshots={selected.screenshots} />
            )}

            <div>
              <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                {t(selected.upcoming ? "Fonctionnalités prévues" : "Points clés")}
              </h4>
              <ul className="space-y-2">
                {selected.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start text-gray-600 dark:text-gray-400">
                    <span className="text-blue-600 mr-2">▸</span>
                    {t(highlight)}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                {t(selected.upcoming ? "Technologies envisagées" : "Technologies")}
              </h4>
              <Tags tags={selected.tags} />
            </div>

            {selected.link && (
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors justify-self-start"
              >
                <Github className="w-4 h-4" />
                {t("Voir sur GitHub")}
              </a>
            )}
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}
