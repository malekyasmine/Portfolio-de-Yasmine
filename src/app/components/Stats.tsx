import { motion } from "motion/react"
import { useEffect, useState } from "react"

export function Stats() {
  const stats = [
    { value: 15, suffix: "+", label: "Projets", duration: 2 },
    { value: 30, suffix: "K+", label: "Lignes de Code", duration: 2.2 },
    { value: 8, suffix: "+", label: "Technologies", duration: 1.8 },
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-700 dark:to-cyan-700" id="stats">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <Counter value={stat.value} suffix={stat.suffix} duration={stat.duration} />
              <div className="text-sm md:text-base text-blue-100 dark:text-blue-200 mt-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Counter({ value, suffix, duration }: { value: number; suffix: string; duration: number }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (hasAnimated) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true)
          const increment = value / (duration * 60)
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, 1000 / 60)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.5 }
    )

    const element = document.getElementById("stats")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [value, duration, hasAnimated])

  return (
    <div className="text-4xl md:text-5xl font-bold text-white font-mono">
      {count}{suffix}
    </div>
  )
}
