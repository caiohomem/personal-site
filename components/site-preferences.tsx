"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import type { Locale } from "@/lib/site-content"

export type ThemeMode = "dark" | "light"

type SitePreferencesContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
}

const SitePreferencesContext = createContext<SitePreferencesContextValue | null>(null)

const localeStorageKey = "caio-site-locale"
const themeStorageKey = "caio-site-theme"

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")
  const [theme, setThemeState] = useState<ThemeMode>("dark")
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(localeStorageKey)
    const storedTheme = window.localStorage.getItem(themeStorageKey)

    if (storedLocale === "pt" || storedLocale === "en") {
      setLocaleState(storedLocale)
    }

    if (storedTheme === "light" || storedTheme === "dark") {
      setThemeState(storedTheme)
    }

    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) {
      return
    }

    window.localStorage.setItem(localeStorageKey, locale)
    document.documentElement.lang = locale
  }, [hydrated, locale])

  useEffect(() => {
    if (!hydrated) {
      return
    }

    window.localStorage.setItem(themeStorageKey, theme)
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle("theme-light", theme === "light")
    document.documentElement.classList.toggle("theme-dark", theme === "dark")
  }, [hydrated, theme])

  const value = useMemo<SitePreferencesContextValue>(
    () => ({
      locale,
      setLocale: setLocaleState,
      theme,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((current) => (current === "dark" ? "light" : "dark")),
    }),
    [locale, theme],
  )

  return <SitePreferencesContext.Provider value={value}>{children}</SitePreferencesContext.Provider>
}

export function useSitePreferences() {
  const context = useContext(SitePreferencesContext)
  if (!context) {
    throw new Error("useSitePreferences must be used within SitePreferencesProvider")
  }

  return context
}
