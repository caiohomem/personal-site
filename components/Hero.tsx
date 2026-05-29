"use client"

import { motion, useReducedMotion } from "framer-motion"
import { heroLinks } from "@/lib/data"
import { CTAButton } from "./CTAButton"

const workflow = [
  "GitHub Issue",
  "Plan",
  "Execute",
  "Verify",
  "Pull Request",
  "Memory",
]

export function Hero() {
  const reduceMotion = useReducedMotion()

  const itemMotion = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55 },
  }

  return (
    <section className="relative overflow-hidden pt-14 sm:pt-20">
      <div className="container grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="relative z-10">
          <motion.div {...itemMotion} transition={{ duration: 0.45 }} className="inline-flex">
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-200">
              Available for remote AI/startup/backend opportunities
            </span>
          </motion.div>

          <motion.p
            {...itemMotion}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300/80"
          >
            Caio Chagas
          </motion.p>

          <motion.h1
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-slate-50 text-balance sm:text-6xl lg:text-7xl"
          >
            Principal .NET Developer evolving into AI Engineering &amp; Agentic Systems
          </motion.h1>

          <motion.p
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl"
          >
            26 years building enterprise backend systems, now focused on AI-assisted software delivery,
            autonomous coding agents, LLM tool execution, RAG-ready memory and developer automation.
          </motion.p>

          <motion.div
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <CTAButton href={heroLinks.resume} download external ariaLabel="Download Caio Chagas resume">
              Download Resume
            </CTAButton>
            <CTAButton href={heroLinks.github} variant="secondary" external ariaLabel="View Caio Chagas GitHub profile">
              View GitHub
            </CTAButton>
            <CTAButton href={heroLinks.linkedin} variant="ghost" external ariaLabel="Connect with Caio Chagas on LinkedIn">
              Connect on LinkedIn
            </CTAButton>
          </motion.div>

          <motion.dl
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {[
              ["Experience", "26 years"],
              ["Primary Stack", "C# / .NET / Azure"],
              ["Current Focus", "AI engineering"],
            ].map(([label, value]) => (
              <div key={label} className="glass panel-glow rounded-3xl p-4">
                <dt className="text-sm text-slate-400">{label}</dt>
                <dd className="mt-2 text-lg font-semibold text-slate-100">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10 blur-2xl" />
          <div className="glass panel-glow relative overflow-hidden rounded-[2rem] border border-white/12 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div>
                <div className="text-sm font-medium text-slate-200">Agent workflow</div>
                <div className="mt-1 text-xs text-slate-400">From issue to memory</div>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                Mission control
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {workflow.map((step, index) => (
                <motion.div
                  key={step}
                  initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.16 + index * 0.08 }}
                  className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/4 px-4 py-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-sm font-semibold text-cyan-200">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-100">{step}</div>
                  </div>
                  {index < workflow.length - 1 ? (
                    <div className="hidden h-px flex-1 bg-gradient-to-r from-cyan-400/50 to-transparent sm:block" />
                  ) : null}
                </motion.div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Signal in", "GitHub issue or request"],
                ["Output", "Plan, log, verification and memory"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-slate-950/50 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
                  <div className="mt-2 text-sm text-slate-200">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
