import { Bot, BrainCircuit, Database, Monitor, Wrench } from "lucide-react"

// Positions en pourcentage du carré, reprises par les lignes du SVG (viewBox 0 0 100 100)
const nodes = [
  { label: "Mémoire", icon: Database, x: 17, y: 18, path: "M17 18 C 17 40, 32 50, 50 50" },
  { label: "LLM", icon: BrainCircuit, x: 83, y: 18, path: "M83 18 C 83 40, 68 50, 50 50" },
  { label: "Outils", icon: Wrench, x: 17, y: 82, path: "M50 50 C 32 50, 17 60, 17 82" },
  { label: "Interface", icon: Monitor, x: 83, y: 82, path: "M50 50 C 68 50, 83 60, 83 82" },
]

export function AgentDiagram() {
  return (
    <div
      role="img"
      aria-label="Schéma : un agent IA relié à une mémoire, un LLM, des outils et une interface"
      className="relative w-full max-w-[26rem] aspect-square mx-auto"
    >
      <div className="absolute inset-1/4 bg-blue-500/20 dark:bg-blue-500/30 rounded-full blur-3xl" />

      <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className="absolute inset-0 w-full h-full overflow-visible">
        <circle cx="50" cy="50" r="23" className="agent-orbit" />
        {nodes.map(({ label, path }, index) => (
          <g key={label}>
            <path d={path} className="agent-link" />
            <path
              d={path}
              pathLength={100}
              className="agent-pulse"
              style={{ animationDelay: `${index * -0.8}s` }}
            />
          </g>
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="agent-core flex flex-col items-center justify-center gap-1 w-28 h-28 rounded-3xl bg-white dark:bg-gray-950 border-2 border-sky-400">
          <Bot className="w-10 h-10 text-blue-600 dark:text-sky-300" />
          <span className="text-sm font-semibold text-gray-900 dark:text-white">Agent IA</span>
        </div>
      </div>

      {nodes.map(({ label, icon: Icon, x, y }) => (
        <div
          key={label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <div className="agent-node flex flex-col items-center justify-center gap-1.5 w-24 h-20 rounded-2xl bg-white dark:bg-gray-900 border border-sky-400/60">
            <Icon className="w-6 h-6 text-blue-600 dark:text-sky-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
