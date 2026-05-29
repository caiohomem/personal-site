"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"

type ProjectCardProps = {
  title: string
  description: string
  tech: readonly string[]
  highlights: readonly string[]
  link: string
}

export function ProjectCard({ title, description, tech, highlights, link }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className="group glass panel-glow flex h-full flex-col rounded-[1.8rem] border border-white/10 p-6 transition-colors hover:border-cyan-400/25"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-slate-50">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
        </div>
        <Link
          href={link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${title} on GitHub`}
          className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-200"
        >
          <span className="sr-only">Open repository</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="M7 17L17 7M10 7h7v7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/8 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-6 grid gap-3">
        {highlights.map((item) => (
          <div key={item} className="flex items-start gap-3 text-sm text-slate-300">
            <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300/80 shadow-[0_0_16px_rgba(34,211,238,0.65)]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </motion.article>
  )
}
