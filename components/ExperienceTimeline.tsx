"use client"

import { motion, useReducedMotion } from "framer-motion"

type ExperienceItem = {
  company: string
  role: string
  period: string
  focus: string
}

type ExperienceTimelineProps = {
  items: readonly ExperienceItem[]
  earlierCareer: readonly string[]
  earlierCareerLabel: string
}

export function ExperienceTimeline({ items, earlierCareer, earlierCareerLabel }: ExperienceTimelineProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-400/60 via-white/10 to-transparent md:left-6" />
      <div className="space-y-5">
        {items.map((item, index) => (
          <motion.article
            key={`${item.company}-${item.period}`}
            initial={reduceMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
            className="relative pl-12 md:pl-16"
          >
            <div className="absolute left-0 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-xs font-bold text-cyan-200 md:left-1">
              {String(items.length - index).padStart(2, "0")}
            </div>
            <div className="glass panel-glow rounded-[1.6rem] border border-white/10 p-5 md:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-50">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-cyan-200/90">{item.company}</p>
                </div>
                <p className="text-sm text-slate-400">{item.period}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.focus}</p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-6 rounded-[1.6rem] border border-white/10 bg-white/4 p-5">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{earlierCareerLabel}</p>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          {earlierCareer.join(" • ")}
        </p>
      </div>
    </div>
  )
}
