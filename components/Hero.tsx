"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { heroLinks } from "@/lib/data"
import { CTAButton } from "./CTAButton"
import { siteContent } from "@/lib/site-content"
import { useSitePreferences } from "./site-preferences"

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { locale, theme } = useSitePreferences()
  const content = siteContent[locale]
  const availabilityClass =
    theme === "light"
      ? "rounded-full border border-emerald-500/25 bg-emerald-500/12 px-4 py-2 text-sm font-medium text-emerald-800"
      : "rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-200"

  const itemMotion = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55 },
  }

  return (
    <section className="relative overflow-hidden pt-8 sm:pt-10 lg:pt-12">
      <div className="container grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="relative z-10">
          <motion.div {...itemMotion} transition={{ duration: 0.45 }} className="inline-flex">
            <span className={availabilityClass}>
              {content.hero.availability}
            </span>
          </motion.div>

          <motion.p
            {...itemMotion}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300/80"
          >
            {content.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-slate-50 text-balance sm:text-6xl lg:text-7xl"
          >
            {content.hero.title}
          </motion.h1>

          <motion.p
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl"
          >
            {content.hero.description}
          </motion.p>

          <motion.div
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <CTAButton href={heroLinks.resumeEn} download ariaLabel="Download Caio Chagas resume in English">
              {content.hero.downloadEn}
            </CTAButton>
            <CTAButton href={heroLinks.resumePt} variant="secondary" download ariaLabel="Download Caio Chagas resume in Portuguese">
              {content.hero.downloadPt}
            </CTAButton>
            <CTAButton href={heroLinks.github} variant="secondary" external ariaLabel="View Caio Chagas GitHub profile">
              {content.hero.github}
            </CTAButton>
            <CTAButton href={heroLinks.linkedin} variant="ghost" external ariaLabel="Connect with Caio Chagas on LinkedIn">
              {content.hero.linkedin}
            </CTAButton>
          </motion.div>

          <motion.dl
            {...itemMotion}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {content.hero.stats.map(([label, value]) => (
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
          <div className="glass panel-glow relative overflow-hidden rounded-[2rem] border border-white/12 p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div>
                <div className="text-sm font-medium text-slate-200">{content.hero.profileTitle}</div>
                <div className="mt-1 text-xs text-slate-400">{content.hero.profileSubtitle}</div>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                {content.hero.profileBadge}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/40">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/CaioLinkedin.png"
                  alt="Portrait of Caio Chagas"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                [content.hero.languageLabel, content.hero.languageValue],
                [content.hero.focusLabel, content.hero.focusValue],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-slate-950/50 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
                  <div className="mt-2 text-sm text-slate-200">{value}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <CTAButton href={heroLinks.resumeEn} download ariaLabel="Download Caio Chagas resume in English" className="w-full justify-center">
                CV EN
              </CTAButton>
              <CTAButton
                href={heroLinks.resumePt}
                variant="secondary"
                download
                ariaLabel="Download Caio Chagas resume in Portuguese"
                className="w-full justify-center"
              >
                CV PT
              </CTAButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
