"use client"

import { createContext, useContext, useEffect } from "react"
import type { ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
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
  const router = useRouter()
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
    // (e.g. /من-نحن <-> /about). English URLs are served without the /en prefix.
    const target = localizedHref(pathname || "/", nextLanguage)
    const cleanTarget = target === "/en" ? "/" : target.startsWith("/en/") ? target.slice(3) : target
    const current = (() => { try { return decodeURIComponent(pathname || "/") } catch { return pathname || "/" } })()
    if (cleanTarget !== "/" && cleanTarget !== current) {
      router.push(cleanTarget + window.location.hash)
    } else {
      router.refresh()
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
