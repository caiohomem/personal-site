"use client"

import { motion, useReducedMotion } from "framer-motion"

export function AnimatedBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-mask absolute inset-0 opacity-[0.18]" />
      <div className="noise absolute inset-0" />

      <motion.div
        className="absolute left-[-8rem] top-[-6rem] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, 18, 0] }}
        transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-6rem] top-32 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
        animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
        transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
    </div>
  )
}
