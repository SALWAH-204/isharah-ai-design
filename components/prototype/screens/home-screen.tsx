"use client"

import {
  Type,
  Camera,
  GraduationCap,
  Bell,
  ChevronLeft,
  Clock,
  Sparkles,
  Siren,
} from "lucide-react"
import { BottomNav } from "../bottom-nav"
import { useApp, type ScreenId } from "../app-context"

const actions: {
  title: string
  desc: string
  icon: typeof Type
  screen: ScreenId
  tint: string
  iconBg: string
}[] = [
  {
    title: "نص إلى إشارة",
    desc: "اكتب وشاهد الإشارة",
    icon: Type,
    screen: "text-to-sign",
    tint: "bg-primary text-primary-foreground",
    iconBg: "bg-white/20",
  },
  {
    title: "إشارة إلى نص",
    desc: "استخدم الكاميرا",
    icon: Camera,
    screen: "sign-to-text",
    tint: "bg-teal text-teal-foreground",
    iconBg: "bg-white/20",
  },
  {
    title: "تعلّم الإشارات",
    desc: "دروس واختبارات",
    icon: GraduationCap,
    screen: "learn",
    tint: "bg-card text-foreground border border-border",
    iconBg: "bg-primary/10 text-primary",
  },
]

const recent = [
  { text: "شكرًا لك", time: "قبل ٥ دقائق" },
  { text: "كيف حالك؟", time: "اليوم ١٠:٣٠" },
  { text: "أين المستشفى؟", time: "أمس" },
]

export function HomeScreen() {
  const { navigate } = useApp()

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28 pt-6">
        {/* Greeting */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">مرحبًا،</p>
            <h1 className="text-2xl font-bold text-foreground">سلوى</h1>
          </div>
          <button
            type="button"
            className="relative flex size-10 items-center justify-center rounded-full bg-card shadow-sm ring-1 ring-border"
            aria-label="الإشعارات"
          >
            <Bell className="size-5 text-foreground" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-destructive" />
          </button>
        </div>

        {/* Hero prompt card */}
        <div className="mt-5 overflow-hidden rounded-3xl bg-primary p-5 text-primary-foreground">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <Sparkles className="size-4" />
            <span>Isharah AI</span>
          </div>
          <h2 className="mt-2 text-balance text-xl font-bold leading-snug">
            ماذا تريدين أن تفعلي اليوم؟
          </h2>
          <button
            type="button"
            onClick={() => navigate("text-to-sign")}
            className="mt-4 flex items-center gap-1 rounded-full bg-white/15 px-4 py-2 text-sm font-medium"
          >
            ابدئي ترجمة سريعة
            <ChevronLeft className="size-4" />
          </button>
        </div>

        {/* Main actions */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate(actions[0].screen)}
            className={`col-span-2 flex items-center gap-4 rounded-2xl p-4 text-right ${actions[0].tint}`}
          >
            <span className={`flex size-12 items-center justify-center rounded-xl ${actions[0].iconBg}`}>
              <Type className="size-6" />
            </span>
            <span className="flex-1">
              <span className="block text-base font-bold">{actions[0].title}</span>
              <span className="block text-sm opacity-80">{actions[0].desc}</span>
            </span>
          </button>

          {actions.slice(1).map((a) => {
            const Icon = a.icon
            return (
              <button
                key={a.title}
                type="button"
                onClick={() => navigate(a.screen)}
                className={`flex flex-col gap-3 rounded-2xl p-4 text-right ${a.tint}`}
              >
                <span className={`flex size-12 items-center justify-center rounded-xl ${a.iconBg}`}>
                  <Icon className="size-6" />
                </span>
                <span>
                  <span className="block text-base font-bold">{a.title}</span>
                  <span className="block text-sm opacity-80">{a.desc}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Emergency quick access */}
        <button
          type="button"
          onClick={() => navigate("emergency")}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-right"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-destructive text-white">
            <Siren className="size-5" />
          </span>
          <span className="flex-1">
            <span className="block font-bold text-destructive">إشارات الطوارئ</span>
            <span className="block text-sm text-destructive/80">وصول سريع عند الحاجة</span>
          </span>
          <ChevronLeft className="size-5 text-destructive/70" />
        </button>

        {/* Recent translations */}
        <section className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground">آخر الترجمات</h3>
            <button
              type="button"
              onClick={() => navigate("text-to-sign")}
              className="text-sm font-medium text-primary"
            >
              عرض الكل
            </button>
          </div>
          <ul className="flex flex-col gap-2">
            {recent.map((r) => (
              <li
                key={r.text}
                className="flex items-center gap-3 rounded-2xl bg-card p-3.5 ring-1 ring-border"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                  <Clock className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium text-foreground">{r.text}</span>
                  <span className="block text-xs text-muted-foreground">{r.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sign of the day */}
        <section className="mt-7">
          <h3 className="mb-3 text-base font-bold text-foreground">إشارة اليوم</h3>
          <div className="flex items-center gap-4 rounded-3xl bg-gradient-to-l from-teal/15 to-primary/10 p-4">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-card text-3xl shadow-sm">
              <GraduationCap className="size-8 text-teal" />
            </span>
            <div className="flex-1">
              <p className="text-lg font-bold text-foreground">سلام</p>
              <p className="text-sm text-muted-foreground">
                تعلّمي إشارة التحية الأكثر استخدامًا اليوم.
              </p>
            </div>
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  )
}
