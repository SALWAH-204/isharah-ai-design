"use client"

import { ArrowLeft } from "lucide-react"
import type { ReactNode } from "react"
import { useApp, useT, type ScreenId } from "./app-context"

export function ScreenHeader({
  title,
  back,
  action,
}: {
  title: string
  back?: ScreenId
  action?: ReactNode
}) {
  const { navigate, lang } = useApp()
  const t = useT()
  return (
    <header className="flex items-center justify-between gap-3 px-5 pb-3 pt-5">
      <div className="flex items-center gap-3">
        {back && (
          <button
            type="button"
            onClick={() => navigate(back)}
            className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground"
            aria-label={t.common.back}
          >
            {/* arrow points toward where "back" is: right in RTL, left in LTR */}
            <ArrowLeft className={lang === "ar" ? "size-5 -scale-x-100" : "size-5"} />
          </button>
        )}
        <h1 className="text-lg font-bold text-foreground">{title}</h1>
      </div>
      {action}
    </header>
  )
}
