"use client"

import Link from "next/link"
import { contactLinks } from "@/lib/data"
import { siteContent } from "@/lib/site-content"
import { useSitePreferences } from "./site-preferences"

export function Footer() {
  const { locale } = useSitePreferences()
  const content = siteContent[locale]

  return (
    <footer className="border-t border-white/6">
      <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-200">Caio Chagas</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{content.footer.summary}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          {content.navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-slate-100">
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${contactLinks.email}`} className="transition-colors hover:text-slate-100">
            {content.footer.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
