"use client"

import Image from "next/image"
import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { heroLinks } from "@/lib/data"
import { CTAButton } from "./CTAButton"
import { siteContent } from "@/lib/site-content"
import { useSitePreferences } from "./site-preferences"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const { locale, setLocale, theme, toggleTheme } = useSitePreferences()
  const content = siteContent[locale]
  const themeLabel = theme === "dark" ? "Light theme" : "Dark theme"
  const languageControlClass = "rounded-full px-3 py-2 transition-colors"
  const activeLanguageClass = "bg-cyan-400 text-slate-950"
  const inactiveLanguageClass = "text-slate-300 hover:text-white"

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-slate-950/70 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="#top" className="group flex items-center gap-3" aria-label="Scroll to top">
          <div className="relative h-11 w-11 overflow-hidden rounded-2xl border border-cyan-400/20 bg-cyan-400/10 shadow-glow">
            <Image
              src="/CaioLinkedin.png"
              alt="Portrait of Caio Chagas"
              fill
              sizes="44px"
              className="object-cover object-center"
            />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-slate-100">Caio Chagas</div>
            <div className="text-xs text-slate-400">{locale === "en" ? "Principal .NET Developer" : "Principal .NET Developer"}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {content.navItems.map((item) => (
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
          <div className="flex items-center rounded-full border border-white/10 bg-white/5 p-1 text-xs font-semibold">
            <Link
              href="/"
              onClick={() => setLocale("en")}
              className={`${languageControlClass} ${locale === "en" ? activeLanguageClass : inactiveLanguageClass}`}
              aria-current={locale === "en" ? "page" : undefined}
            >
              EN
            </Link>
            <Link
              href="/pt"
              onClick={() => setLocale("pt")}
              className={`${languageControlClass} ${locale === "pt" ? activeLanguageClass : inactiveLanguageClass}`}
              aria-current={locale === "pt" ? "page" : undefined}
            >
              PT
            </Link>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-white/20 hover:bg-white/10"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              {theme === "dark" ? (
                <>
                  <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.7 6.7l1.5 1.5M15.8 15.8l1.5 1.5M17.3 6.7l-1.5 1.5M8.2 15.8l-1.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M15.5 12.4a5 5 0 1 1-3.9-7.9 6.5 6.5 0 1 0 3.9 7.9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <circle cx="17.5" cy="7.5" r="1.1" stroke="currentColor" strokeWidth="1.4" />
                </>
              )}
            </svg>
            <span className="hidden sm:inline">{themeLabel}</span>
          </button>

          <CTAButton href={heroLinks.resumeEn} variant="ghost" download ariaLabel="Download resume in English">
            CV EN
          </CTAButton>
          <CTAButton href={heroLinks.resumePt} variant="secondary" download ariaLabel="Download resume in Portuguese">
            CV PT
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
              {content.navItems.map((item) => (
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
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-2">
                  <Link
                    href="/"
                    onClick={() => {
                      setLocale("en")
                      setOpen(false)
                    }}
                    className={`flex-1 rounded-xl px-3 py-2 text-center text-sm font-semibold transition-colors ${locale === "en" ? "bg-cyan-400 text-slate-950" : "text-slate-300"}`}
                  >
                    EN
                  </Link>
                  <Link
                    href="/pt"
                    onClick={() => {
                      setLocale("pt")
                      setOpen(false)
                    }}
                    className={`flex-1 rounded-xl px-3 py-2 text-center text-sm font-semibold transition-colors ${locale === "pt" ? "bg-cyan-400 text-slate-950" : "text-slate-300"}`}
                  >
                    PT
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    {theme === "dark" ? (
                      <>
                        <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.7" />
                        <path d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.7 6.7l1.5 1.5M15.8 15.8l1.5 1.5M17.3 6.7l-1.5 1.5M8.2 15.8l-1.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </>
                    ) : (
                      <>
                        <path d="M15.5 12.4a5 5 0 1 1-3.9-7.9 6.5 6.5 0 1 0 3.9 7.9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                        <circle cx="17.5" cy="7.5" r="1.1" stroke="currentColor" strokeWidth="1.4" />
                      </>
                    )}
                  </svg>
                  <span>{themeLabel}</span>
                </button>
                <CTAButton href={heroLinks.resumeEn} variant="ghost" download className="w-full justify-center">
                  CV EN
                </CTAButton>
                <CTAButton href={heroLinks.resumePt} variant="secondary" download className="w-full justify-center">
                  CV PT
                </CTAButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
