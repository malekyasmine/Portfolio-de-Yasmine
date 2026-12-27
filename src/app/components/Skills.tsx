import { useState } from "react"
import { motion } from "motion/react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import angularLogo from "../../assets/tech/angular.svg"
import css3Logo from "../../assets/tech/css3.svg"
import d3jsLogo from "../../assets/tech/d3js.svg"
import dockerLogo from "../../assets/tech/docker.svg"
import figmaLogo from "../../assets/tech/figma.svg"
import gitLogo from "../../assets/tech/git.svg"
import html5Logo from "../../assets/tech/html5.svg"
import javascriptLogo from "../../assets/tech/javascript.svg"
import jupyterLogo from "../../assets/tech/jupyter.svg"
import kerasLogo from "../../assets/tech/keras.svg"
import langgraphLogo from "../../assets/tech/langgraph.svg"
import matplotlibLogo from "../../assets/tech/matplotlib.svg"
import numpyLogo from "../../assets/tech/numpy.svg"
import pandasLogo from "../../assets/tech/pandas.svg"
import postgresqlLogo from "../../assets/tech/postgresql.svg"
import pythonLogo from "../../assets/tech/python.svg"
import pytorchLogo from "../../assets/tech/pytorch.svg"
import rLogo from "../../assets/tech/r.svg"
import reactLogo from "../../assets/tech/react.svg"
import redisLogo from "../../assets/tech/redis.svg"
import scikitlearnLogo from "../../assets/tech/scikitlearn.svg"
import seleniumLogo from "../../assets/tech/selenium.svg"
import streamlitLogo from "../../assets/tech/streamlit.svg"
import tailwindcssLogo from "../../assets/tech/tailwindcss.svg"
import tensorflowLogo from "../../assets/tech/tensorflow.svg"
import typescriptLogo from "../../assets/tech/typescript.svg"
import vitejsLogo from "../../assets/tech/vitejs.svg"
import { useLanguage } from "../i18n/LanguageProvider"

type Technology = {
  name: string
  /** Absent pour les notions et les outils sans logo : seul le nom s'affiche. */
  logo?: string
  /** Logo trop sombre pour le thème sombre : affiché en blanc. */
  darkLogo?: boolean
}

type SkillCategory = { name: string; technologies: Technology[] }

const categories: SkillCategory[] = [
  {
    name: "Agents IA & LLM",
    technologies: [
      { name: "LangGraph", logo: langgraphLogo, darkLogo: true },
      { name: "Systèmes multi-agents" },
      { name: "Redis", logo: redisLogo },
      { name: "LLM" },
      { name: "Embeddings" },
      { name: "Recherche hybride" },
    ],
  },
  {
    name: "Machine Learning",
    technologies: [
      { name: "Scikit-learn", logo: scikitlearnLogo },
      { name: "TensorFlow", logo: tensorflowLogo },
      { name: "XGBoost" },
      { name: "CUDA" },
      { name: "PyTorch", logo: pytorchLogo },
      { name: "Keras", logo: kerasLogo },
      { name: "Transformers" },
      { name: "CNN" },
      { name: "NLP" },
    ],
  },
  {
    name: "Données & Visualisation",
    technologies: [
      { name: "Pandas", logo: pandasLogo, darkLogo: true },
      { name: "NumPy", logo: numpyLogo },
      { name: "PostgreSQL", logo: postgresqlLogo },
      { name: "Power BI" },
      { name: "D3.js", logo: d3jsLogo },
      { name: "Matplotlib", logo: matplotlibLogo },
      { name: "Streamlit", logo: streamlitLogo },
    ],
  },
  {
    name: "Développement Web",
    technologies: [
      { name: "React", logo: reactLogo },
      { name: "Angular", logo: angularLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Vite", logo: vitejsLogo },
      { name: "HTML", logo: html5Logo },
      { name: "CSS", logo: css3Logo },
    ],
  },
  {
    name: "Langages & Outils",
    technologies: [
      { name: "Python", logo: pythonLogo },
      { name: "SQL" },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "R", logo: rLogo },
      { name: "Git", logo: gitLogo },
      { name: "Docker", logo: dockerLogo },
      { name: "Jupyter", logo: jupyterLogo },
      { name: "Selenium", logo: seleniumLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
]

const filters: SkillCategory[] = [
  {
    name: "Tout",
    // Vue d'ensemble : uniquement les technologies qui ont un logo.
    technologies: categories.flatMap((category) => category.technologies.filter((tech) => tech.logo)),
  },
  ...categories,
]

/** Nombre minimal d'éléments pour que la bande dépasse la largeur de la section. */
const MIN_ITEMS = 14
const SECONDS_PER_ITEM = 2.5

function Marquee({ technologies }: { technologies: Technology[] }) {
  const { t } = useLanguage()
  const copies = Math.ceil(MIN_ITEMS / technologies.length)
  // Deux moitiés identiques : la boucle reprend sans saut à mi-parcours.
  const items = Array.from({ length: copies * 2 }, () => technologies).flat()

  return (
    <div className="marquee overflow-hidden">
      <ul
        className="marquee-track flex w-max items-center"
        style={{ animationDuration: `${copies * technologies.length * SECONDS_PER_ITEM}s` }}
      >
        {items.map(({ name, logo, darkLogo }, index) => (
          <li
            key={index}
            aria-hidden={index >= technologies.length || undefined}
            className="shrink-0 pr-6"
          >
            <div className="flex items-center gap-3 h-14 px-6 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              {logo && (
                <img
                  src={logo}
                  alt=""
                  className={`w-7 h-7 object-contain ${darkLogo ? "dark:brightness-0 dark:invert" : ""}`}
                />
              )}
              <span className="font-medium whitespace-nowrap text-gray-700 dark:text-gray-300">
                {t(name)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const active = filters[activeIndex]

  // Navigation en boucle : après la dernière catégorie, on revient à la première.
  const move = (step: number) =>
    setActiveIndex((index) => (index + step + filters.length) % filters.length)

  const arrowClass =
    "shrink-0 p-2 rounded-full border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-500 hover:text-blue-600 dark:hover:border-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"

  return (
    <section className="py-24 px-4" id="skills">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t("Expertise Technique")}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="mb-12" role="group" aria-label={t("Choisir une catégorie de technologies")}>
          <div className="flex items-center justify-between max-w-md mx-auto">
            <button type="button" onClick={() => move(-1)} aria-label={t("Catégorie précédente")} className={arrowClass}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3
              aria-live="polite"
              className="px-2 text-center text-xl md:text-2xl font-semibold text-gray-900 dark:text-white"
            >
              <motion.span
                key={active.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {t(active.name)}
              </motion.span>
            </h3>
            <button type="button" onClick={() => move(1)} aria-label={t("Catégorie suivante")} className={arrowClass}>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div aria-hidden="true" className="flex justify-center gap-2 mt-4">
            {filters.map((filter, index) => (
              <span
                key={filter.name}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex ? "w-6 bg-blue-600" : "w-1.5 bg-gray-300 dark:bg-gray-700"
                }`}
              />
            ))}
          </div>
        </div>

        <Marquee key={active.name} technologies={active.technologies} />
      </div>
    </section>
  )
}
