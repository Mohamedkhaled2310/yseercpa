"use client"

import { createContext, useContext, useEffect } from "react"
import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { localizedHref } from "@/lib/seo"

export type Language = "ar" | "en"

const LanguageContext = createContext<{ language: Language; toggleLanguage: () => void } | null>(null)

export function LanguageProvider({
  initialLanguage = "ar",
  children,
}: {
  initialLanguage?: Language
  children: ReactNode
}) {
  const pathname = usePathname()
  const language: Language = initialLanguage

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
  }, [language])

  function toggleLanguage() {
    const nextLanguage: Language = language === "ar" ? "en" : "ar"
    document.cookie = `yseer-lang=${nextLanguage}; path=/; max-age=31536000; SameSite=Lax`

    // Inner pages have a different URL per language: go to the matching page
    // (e.g. /من-نحن <-> /about). Switching language swaps the root layout, so do a full
    // page load instead of a client navigation — the router cache would otherwise keep
    // payloads rendered for the other language.
    const target = localizedHref(pathname || "/", nextLanguage)
    const current = (() => { try { return decodeURIComponent(window.location.pathname) } catch { return window.location.pathname } })()
    if (target === current) {
      window.location.reload()
    } else {
      window.location.assign(target + window.location.hash)
    }
  }

  return <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage must be used within LanguageProvider")
  return context
}

export function tx(language: Language, arabic: string, english: string) {
  return language === "ar" ? arabic : english
}
