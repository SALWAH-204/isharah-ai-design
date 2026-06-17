"use client"

import {
  Hand,
  Users,
  Utensils,
  School,
  HeartPulse,
  Siren,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { ScreenHeader } from "../screen-header"
import { BottomNav } from "../bottom-nav"
import { useApp, useT } from "../app-context"

const categoryMeta = [
  { words: 12, progress: 80, icon: Hand, color: "text-primary", bg: "bg-primary/10" },
  { words: 15, progress: 45, icon: Users, color: "text-teal", bg: "bg-teal/10" },
  { words: 20, progress: 30, icon: Utensils, color: "text-warning", bg: "bg-warning/10" },
  { words: 18, progress: 10, icon: School, color: "text-primary", bg: "bg-primary/10" },
  { words: 14, progress: 0, icon: HeartPulse, color: "text-success", bg: "bg-success/10" },
  { words: 8, progress: 0, icon: Siren, color: "text-destructive", bg: "bg-destructive/10" },
]

export function LearnScreen() {
  const { navigate, openLesson, lang } = useApp()
  const t = useT()
  const Chevron = lang === "ar" ? ChevronLeft : ChevronRight
  const categories = categoryMeta.map((m, i) => ({ ...m, title: t.learn.categories[i] }))

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader title={t.learn.title} />

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28">
        {/* progress banner */}
        <div className="flex items-center gap-4 rounded-3xl bg-primary p-5 text-primary-foreground">
          <div className="relative flex size-16 items-center justify-center">
            <svg className="size-16 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="4" />
              <circle
                cx="18" cy="18" r="15.5" fill="none" stroke="white" strokeWidth="4"
                strokeLinecap="round" strokeDasharray="97" strokeDashoffset="38"
              />
            </svg>
            <span className="absolute text-sm font-bold">{t.learn.progressPct}</span>
          </div>
          <div className="flex-1">
            <p className="text-lg font-bold">{t.learn.progressTitle}</p>
            <p className="text-sm text-primary-foreground/80">{t.learn.progressDesc}</p>
          </div>
        </div>

        {/* take a quiz */}
        <button
          type="button"
          onClick={() => navigate("quiz")}
          className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-teal/30 bg-teal/10 p-4 text-start"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-teal text-teal-foreground">
            <School className="size-5" />
          </span>
          <span className="flex-1">
            <span className="block font-bold text-foreground">{t.learn.quizTitle}</span>
            <span className="block text-sm text-muted-foreground">{t.learn.quizDesc}</span>
          </span>
          <Chevron className="size-5 text-muted-foreground" />
        </button>

        <h3 className="mb-3 mt-7 text-base font-bold text-foreground">{t.learn.categoriesTitle}</h3>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((c) => {
            const Icon = c.icon
            return (
              <button
                key={c.title}
                type="button"
                onClick={() => {
                  openLesson(c.title)
                  navigate("lesson")
                }}
                className="flex flex-col gap-3 rounded-2xl bg-card p-4 text-start ring-1 ring-border"
              >
                <span className={`flex size-11 items-center justify-center rounded-xl ${c.bg} ${c.color}`}>
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-bold text-foreground">{c.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    {c.words} {t.learn.wordUnit}
                  </span>
                </span>
                <span className="mt-1">
                  <span className="flex h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <span
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${c.progress}%` }}
                    />
                  </span>
                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    {c.progress}{t.learn.completeSuffix}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
