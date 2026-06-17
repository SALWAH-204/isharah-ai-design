"use client"

import {
  Languages,
  GraduationCap,
  Award,
  Settings,
  Globe,
  Moon,
  Gauge,
  HelpCircle,
  LogOut,
  ChevronLeft,
  Hand,
  Star,
  Trophy,
} from "lucide-react"
import { ScreenHeader } from "../screen-header"
import { BottomNav } from "../bottom-nav"
import { useApp } from "../app-context"

const stats = [
  { label: "ترجمة", value: "١٢٨", icon: Languages, color: "text-primary", bg: "bg-primary/10" },
  { label: "درس مكتمل", value: "٢٤", icon: GraduationCap, color: "text-teal", bg: "bg-teal/10" },
  { label: "شارة", value: "٦", icon: Award, color: "text-warning", bg: "bg-warning/10" },
]

const badges = [
  { icon: Hand, color: "text-primary", bg: "bg-primary/10", label: "أول إشارة" },
  { icon: Star, color: "text-warning", bg: "bg-warning/10", label: "متعلّم نشط" },
  { icon: Trophy, color: "text-teal", bg: "bg-teal/10", label: "بطل الأسبوع" },
  { icon: GraduationCap, color: "text-success", bg: "bg-success/10", label: "١٠ دروس" },
]

export function ProfileScreen() {
  const { navigate, setDark, dark } = useApp()

  const settings = [
    { icon: Globe, label: "اللغة", value: "العربية", onClick: () => navigate("settings") },
    {
      icon: Moon,
      label: "الوضع الليلي",
      value: dark ? "مفعّل" : "معطّل",
      onClick: () => setDark(!dark),
    },
    { icon: Gauge, label: "سرعة الإشارة", value: "متوسط", onClick: () => navigate("settings") },
    { icon: HelpCircle, label: "المساعدة", onClick: () => navigate("settings") },
  ]

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader
        title="حسابي"
        action={
          <button
            type="button"
            onClick={() => navigate("settings")}
            className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground"
            aria-label="الإعدادات"
          >
            <Settings className="size-5" />
          </button>
        }
      />

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28">
        {/* user */}
        <div className="flex flex-col items-center text-center">
          <div className="flex size-24 items-center justify-center rounded-full bg-gradient-to-b from-primary to-teal text-3xl font-bold text-white">
            س
          </div>
          <h2 className="mt-3 text-xl font-bold text-foreground">سلوى أحمد</h2>
          <p className="text-sm text-muted-foreground">salwa@example.com</p>
        </div>

        {/* stats */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-card p-3 ring-1 ring-border"
              >
                <span className={`flex size-9 items-center justify-center rounded-lg ${s.bg} ${s.color}`}>
                  <Icon className="size-4" />
                </span>
                <span className="text-lg font-bold text-foreground">{s.value}</span>
                <span className="text-[11px] text-muted-foreground">{s.label}</span>
              </div>
            )
          })}
        </div>

        {/* badges */}
        <section className="mt-7">
          <h3 className="mb-3 text-base font-bold text-foreground">الشارات المكتسبة</h3>
          <div className="grid grid-cols-4 gap-3">
            {badges.map((b) => {
              const Icon = b.icon
              return (
                <div key={b.label} className="flex flex-col items-center gap-1.5">
                  <span className={`flex size-14 items-center justify-center rounded-2xl ${b.bg} ${b.color}`}>
                    <Icon className="size-6" />
                  </span>
                  <span className="text-center text-[10px] leading-tight text-muted-foreground">
                    {b.label}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        {/* settings list */}
        <section className="mt-7">
          <h3 className="mb-3 text-base font-bold text-foreground">الإعدادات</h3>
          <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
            {settings.map((s, i) => {
              const Icon = s.icon
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={s.onClick}
                  className={`flex w-full items-center gap-3 p-4 text-right ${
                    i !== settings.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex-1 font-medium text-foreground">{s.label}</span>
                  {s.value && <span className="text-sm text-muted-foreground">{s.value}</span>}
                  <ChevronLeft className="size-4 text-muted-foreground" />
                </button>
              )
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={() => navigate("login")}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-destructive/10 p-4 font-medium text-destructive"
        >
          <LogOut className="size-5" />
          تسجيل الخروج
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
