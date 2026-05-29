"use client"

import { motion, useReducedMotion } from "framer-motion"

type SkillGroupProps = {
  title: string
  skills: readonly string[]
}

export function SkillGroup({ title, skills }: SkillGroupProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="glass panel-glow rounded-[1.6rem] border border-white/10 p-5"
    >
      <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300/80">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <motion.span
            key={skill}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.015 }}
            className="rounded-full border border-white/8 bg-white/5 px-3 py-1.5 text-sm text-slate-200"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.section>
  )
}
