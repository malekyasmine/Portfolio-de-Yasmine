// Icônes Microsoft Fluent (licence MIT)
import agents from "../../assets/agent/agents.svg"
import api from "../../assets/agent/api.svg"
import base from "../../assets/agent/base.svg"
import code from "../../assets/agent/code.svg"
import humain from "../../assets/agent/humain.svg"
import interfaceIcon from "../../assets/agent/interface.svg"
import llm from "../../assets/agent/llm.svg"
import memoire from "../../assets/agent/memoire.svg"
import planification from "../../assets/agent/planification.svg"
import robot from "../../assets/agent/robot.svg"
import web from "../../assets/agent/web.svg"
import { useLanguage } from "../i18n/LanguageProvider"

const WIDTH = 100
const HEIGHT = 112

// x et y : centre de l'icône dans le repère du SVG ; size : largeur de l'icône
const nodes = [
  { label: "Planification", icon: planification, x: 45, y: 9, size: 13 },
  { label: "Contrôle humain", icon: humain, x: 86, y: 11, size: 15 },
  { label: "Mémoire", icon: memoire, x: 12, y: 24, size: 14 },
  { label: "Base de données", icon: base, x: 12, y: 57, size: 13 },
  { label: "Autres agents", icon: agents, x: 88, y: 48, size: 16 },
  { label: "LLM", icon: llm, x: 13, y: 90, size: 17 },
  { label: "Interface", icon: interfaceIcon, x: 89, y: 84, size: 17 },
  { label: "API", icon: api, x: 41, y: 87, size: 10 },
  { label: "Web", icon: web, x: 61, y: 87, size: 10 },
  { label: "Code", icon: code, x: 51, y: 99, size: 10 },
]

const arrows = [
  { d: "M46.6 41 L45.3 22.5" },
  { d: "M39.5 44.5 L22 30" },
  { d: "M55.5 48.8 L78 47.7" },
  { d: "M41 55 L20 81" },
  { d: "M53.5 54.5 L80 76" },
  { d: "M47.8 57.5 L50.3 74.5" },
  { d: "M76 12 L55 9.5" },
  { d: "M12 38 L12 48", dashed: true },
]

const top = (y: number) => `${(y / HEIGHT) * 100}%`

export function AgentDiagram() {
  const { t } = useLanguage()
  return (
    <div
      role="img"
      aria-label={t("Schéma d'un agent IA relié à une mémoire, un LLM, des outils (API, web, code), d'autres agents, une interface et une planification sous contrôle humain")}
      className="@container relative w-full max-w-[30rem] mx-auto text-gray-800 dark:text-gray-100"
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    >
      {/* Boîte à outils */}
      <div
        className="absolute rounded-xl border-2 border-emerald-500 bg-emerald-100 dark:bg-emerald-400/15"
        style={{ left: "31%", width: "40%", top: top(78), height: top(32) }}
      />
      <span
        className="absolute -translate-x-1/2 -translate-y-1/2 px-3 py-0.5 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[11px] @md:text-sm font-semibold"
        style={{ left: "51%", top: top(78) }}
      >
        {t("Outils")}
      </span>

      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} fill="none" stroke="currentColor" aria-hidden="true" className="absolute inset-0 w-full h-full">
        <defs>
          <marker id="agent-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1.5 1.5 L8.5 5 L1.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>
        {arrows.map(({ d, dashed }) => (
          <path key={d} d={d} strokeWidth={0.5} strokeDasharray={dashed ? "1.4 1.1" : undefined} markerEnd="url(#agent-arrow)" />
        ))}
      </svg>

      <img src={robot} alt="" className="absolute w-[15%] -translate-x-1/2 -translate-y-1/2" style={{ left: "47%", top: top(49) }} />
      <span className="absolute text-xs @md:text-base font-semibold whitespace-nowrap" style={{ left: "54.5%", top: top(41) }}>
        {t("Agent IA")}
      </span>

      {nodes.map(({ label, icon, x, y, size }) => (
        <div
          key={label}
          className="absolute -translate-x-1/2 -translate-y-1/2 aspect-square"
          style={{ left: `${x}%`, top: top(y), width: `${size}%` }}
        >
          <img src={icon} alt="" className="w-full h-full" />
          <span className="absolute top-full left-1/2 -translate-x-1/2 text-[11px] @md:text-sm leading-tight font-medium whitespace-nowrap">
            {t(label)}
          </span>
        </div>
      ))}
    </div>
  )
}
