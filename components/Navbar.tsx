"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { navItems, heroLinks } from "@/lib/data"
import { CTAButton } from "./CTAButton"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-slate-950/70 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="#top" className="group flex items-center gap-3" aria-label="Scroll to top">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-sm font-bold text-cyan-200 shadow-glow">
            CC
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-slate-100">Caio Chagas</div>
            <div className="text-xs text-slate-400">Principal .NET Developer</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <CTAButton href={heroLinks.resume} variant="ghost" download external ariaLabel="Download resume">
            Resume
          </CTAButton>
          <CTAButton href={heroLinks.email} ariaLabel="Email Caio">
            Contact
          </CTAButton>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="block h-px w-5 bg-current" />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="border-t border-white/6 bg-slate-950/90 md:hidden"
          >
            <div className="container flex flex-col gap-3 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <CTAButton href={heroLinks.resume} variant="ghost" download external className="w-full justify-center">
                  Resume
                </CTAButton>
                <CTAButton href={heroLinks.email} className="w-full justify-center">
                  Contact
                </CTAButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
