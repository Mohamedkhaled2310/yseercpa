"use client"

import { useEffect, useState } from "react"

export function LoadingPreview() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      className="yseer-page-loader"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        minHeight: "100vh",
        background: "var(--bg, #ffffff)",
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="yseer-loader-mark-wrap">
        <span className="yseer-loader-ring" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/yseer-mark.png"
          alt="Yseer"
          width={64}
          height={46}
          className="yseer-loader-mark"
        />
      </div>
    </div>
  )
}
