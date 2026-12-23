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
  logo: string
  /** Logo trop sombre pour le thème sombre : affiché en blanc. */
  darkLogo?: boolean
}

type SkillCategory = {
  category: string
  technologies: Technology[]
  /** Notions et outils sans logo. */
  others?: string[]
}

const skillCategories: SkillCategory[] = [
  {
    category: "Agents IA & LLM",
    technologies: [
      { name: "LangGraph", logo: langgraphLogo, darkLogo: true },
      { name: "Redis", logo: redisLogo },
    ],
    others: ["Systèmes multi-agents", "LLM", "Embeddings", "Recherche hybride"],
  },
  {
    category: "Machine Learning & Deep Learning",
    technologies: [
      { name: "Scikit-learn", logo: scikitlearnLogo },
      { name: "TensorFlow", logo: tensorflowLogo },
      { name: "Keras", logo: kerasLogo },
      { name: "PyTorch", logo: pytorchLogo },
    ],
    others: ["XGBoost", "Transformers", "CNN", "NLP"],
  },
  {
    category: "Données & Visualisation",
    technologies: [
      { name: "Pandas", logo: pandasLogo, darkLogo: true },
      { name: "NumPy", logo: numpyLogo },
      { name: "PostgreSQL", logo: postgresqlLogo },
      { name: "D3.js", logo: d3jsLogo },
      { name: "Matplotlib", logo: matplotlibLogo },
      { name: "Streamlit", logo: streamlitLogo },
    ],
    others: ["Power BI"],
  },
  {
    category: "Développement Web",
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
    category: "Langages",
    technologies: [
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "R", logo: rLogo },
    ],
    others: ["SQL"],
  },
  {
    category: "Outils",
    technologies: [
      { name: "Git", logo: gitLogo },
      { name: "Docker", logo: dockerLogo },
      { name: "Jupyter", logo: jupyterLogo },
      { name: "Selenium", logo: seleniumLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
]

export function Skills() {
  return (
    <section className="py-24 px-4" id="skills">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Expertise Technique
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600" />
        </motion.div>

        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {skillCategories.map(({ category, technologies, others }) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-[14rem_1fr] gap-6 md:gap-12 py-8 md:items-center"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{category}</h3>
              <div>
                <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-4 gap-y-6">
                  {technologies.map(({ name, logo, darkLogo }) => (
                    <li key={name} className="flex flex-col items-center gap-3 text-center">
                      <img
                        src={logo}
                        alt=""
                        className={`w-10 h-10 object-contain ${darkLogo ? "dark:brightness-0 dark:invert" : ""}`}
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{name}</span>
                    </li>
                  ))}
                </ul>
                {others && (
                  <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Et aussi : </span>
                    {others.join(" · ")}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
