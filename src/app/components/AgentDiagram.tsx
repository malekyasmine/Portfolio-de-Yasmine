import type { CSSProperties } from "react"
import { BrainCircuit, ChartColumn, CodeXml, Database, FileText, MessageSquare, Monitor, Search, Workflow, Wrench } from "lucide-react"

const WIDTH = 100
const HEIGHT = 108

const colors = {
  sky: "#0ea5e9",
  blue: "#3b82f6",
  violet: "#8b5cf6",
  emerald: "#10b981",
  amber: "#f59e0b",
  pink: "#ec4899",
  cyan: "#06b6d4",
  orange: "#f97316",
}

// x et y sont dans le repère du SVG (100 x 108)
const nodes = [
  { label: "Demande", icon: MessageSquare, x: 50, y: 8, color: colors.sky },
  { label: "Mémoire", icon: Database, x: 15, y: 37, color: colors.violet },
  { label: "Orchestrateur", icon: Workflow, x: 50, y: 37, color: colors.blue, main: true },
  { label: "Interface", icon: Monitor, x: 85, y: 37, color: colors.cyan },
  { label: "Recherche", caption: "Agent", icon: Search, x: 15, y: 69, color: colors.emerald },
  { label: "Analyse", caption: "Agent", icon: ChartColumn, x: 50, y: 69, color: colors.amber },
  { label: "Code", caption: "Agent", icon: CodeXml, x: 85, y: 69, color: colors.pink },
  { label: "Documents", icon: FileText, x: 15, y: 99, color: colors.emerald },
  { label: "LLM", icon: BrainCircuit, x: 50, y: 99, color: colors.violet },
  { label: "Outils", icon: Wrench, x: 85, y: 99, color: colors.orange },
]

const links = [
  { path: "M50 8 V37", color: colors.sky },
  { path: "M15 37 H50", color: colors.violet },
  { path: "M50 37 H85", color: colors.cyan },
  { path: "M50 37 C50 55, 15 51, 15 69", color: colors.emerald },
  { path: "M50 37 V69", color: colors.amber },
  { path: "M50 37 C50 55, 85 51, 85 69", color: colors.pink },
  { path: "M15 69 V99", color: colors.emerald },
  { path: "M15 69 C15 86, 50 82, 50 99", color: colors.emerald },
  { path: "M50 69 V99", color: colors.amber },
  { path: "M85 69 C85 86, 50 82, 50 99", color: colors.pink },
  { path: "M85 69 V99", color: colors.pink },
]

export function AgentDiagram() {
  return (
    <div
      role="img"
      aria-label="Schéma : une demande arrive à un orchestrateur, relié à une mémoire et à une interface, qui pilote trois agents (recherche, analyse et code) utilisant des documents, un LLM et des outils"
      className="@container relative w-full max-w-[30rem] mx-auto"
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    >
      <div className="absolute left-0 top-1/4 w-1/2 h-1/2 bg-violet-500/15 dark:bg-violet-500/20 rounded-full blur-3xl" />
      <div className="absolute right-0 top-1/3 w-1/2 h-1/2 bg-pink-500/10 dark:bg-pink-500/15 rounded-full blur-3xl" />

      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} fill="none" aria-hidden="true" className="absolute inset-0 w-full h-full">
        {links.map(({ path, color }, index) => {
          const animation = { animationDelay: `${index * -1.1}s`, animationDuration: `${2.8 + (index % 3) * 0.5}s` }
          return (
            <g key={path} stroke={color}>
              <path d={path} strokeWidth={0.5} strokeOpacity={0.45} />
              <path d={path} pathLength={100} strokeWidth={2.6} strokeOpacity={0.3} className="agent-pulse" style={animation} />
              <path d={path} pathLength={100} strokeWidth={1.1} className="agent-pulse" style={animation} />
            </g>
          )
        })}
      </svg>

      {nodes.map(({ label, caption, icon: Icon, x, y, color, main }) => (
        <div
          key={label}
          className={`agent-node absolute flex flex-col items-center justify-center gap-1 h-[15%] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white dark:bg-gray-950 ${
            main ? "agent-node-main w-[31%]" : "w-[26%]"
          }`}
          style={{ left: `${x}%`, top: `${(y / HEIGHT) * 100}%`, "--node": color } as CSSProperties}
        >
          <Icon className="w-4 h-4 @md:w-5 @md:h-5" style={{ color }} />
          <span className="text-[11px] @md:text-sm leading-tight font-medium text-gray-800 dark:text-gray-100">
            {label}
          </span>
          {caption && (
            <span
              className="absolute -top-3 @md:-top-2 px-1.5 rounded-full text-[9px] @md:text-[10px] leading-3.5 @md:leading-4 font-semibold text-gray-950"
              style={{ backgroundColor: color }}
            >
              {caption}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
