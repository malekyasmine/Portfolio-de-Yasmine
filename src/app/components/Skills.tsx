import { useState } from "react"
import { motion } from "motion/react"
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
            className="flex shrink-0 items-center gap-3 h-12 pr-12"
          >
            {logo && (
              <img
                src={logo}
                alt=""
                className={`w-9 h-9 object-contain ${darkLogo ? "dark:brightness-0 dark:invert" : ""}`}
              />
            )}
            <span className="text-lg font-medium whitespace-nowrap text-gray-700 dark:text-gray-300">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  const [active, setActive] = useState(filters[0])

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
            Expertise Technique
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 mb-12" role="group" aria-label="Filtrer les technologies par catégorie">
          {filters.map((filter) => (
            <button
              key={filter.name}
              type="button"
              aria-pressed={filter === active}
              onClick={() => setActive(filter)}
              className={`pb-2 border-b-2 font-medium transition-colors cursor-pointer ${
                filter === active
                  ? "border-blue-600 text-gray-900 dark:text-white"
                  : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <Marquee key={active.name} technologies={active.technologies} />
      </div>
    </section>
  )
}
