"use client"

import { useEffect } from "react"
import { HandLogo } from "../hand-logo"
import { useApp, useT } from "../app-context"

export function SplashScreen() {
  const { navigate } = useApp()
  const t = useT()

  useEffect(() => {
    const t = setTimeout(() => navigate("onboarding"), 2400)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-primary px-8 text-center">
      {/* soft blue -> teal accent glow */}
      <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-teal/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-[#1d4ed8] blur-3xl" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex size-28 items-center justify-center rounded-[2rem] bg-white/15 ring-1 ring-white/25 backdrop-blur-sm">
          <HandLogo className="size-16 text-white" />
        </div>
        <h1 className="mt-7 text-4xl font-bold tracking-tight text-white">
          Isharah <span className="text-teal-foreground/90">AI</span>
        </h1>
        <p className="mt-3 text-balance text-base font-medium text-white/85">
          {t.common.tagline}
        </p>
      </div>

      <div className="absolute bottom-12 flex items-center gap-2">
        <span className="size-2 animate-pulse rounded-full bg-white/90 [animation-delay:0ms]" />
        <span className="size-2 animate-pulse rounded-full bg-white/60 [animation-delay:150ms]" />
        <span className="size-2 animate-pulse rounded-full bg-white/40 [animation-delay:300ms]" />
      </div>
    </div>
  )
}
