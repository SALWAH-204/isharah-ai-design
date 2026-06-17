"use client"

import { Globe, Moon, Type, Volume2, ShieldCheck, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { ScreenHeader } from "../screen-header"
import { Toggle } from "../toggle"
import { useApp, type FontSize } from "../app-context"

const fontSizes: { id: FontSize; label: string }[] = [
  { id: "small", label: "صغير" },
  { id: "medium", label: "متوسط" },
  { id: "large", label: "كبير" },
]

export function SettingsScreen() {
  const { dark, setDark, soundOn, setSoundOn, fontSize, setFontSize } = useApp()

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader title="الإعدادات" back="profile" />

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-8">
        {/* language */}
        <p className="mb-2 mt-2 text-sm font-bold text-muted-foreground">عام</p>
        <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
          <div className="flex items-center gap-3 border-b border-border p-4">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Globe className="size-5" />
            </span>
            <span className="flex-1 font-medium text-foreground">اللغة</span>
            <div className="flex rounded-full bg-secondary p-0.5 text-sm font-medium">
              <span className="rounded-full bg-card px-3 py-1 text-foreground shadow-sm">
                عربي
              </span>
              <span className="px-3 py-1 text-muted-foreground">EN</span>
            </div>
          </div>

          <div className="flex items-center gap-3 border-b border-border p-4">
            <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-foreground">
              <Moon className="size-5" />
            </span>
            <span className="flex-1 font-medium text-foreground">الوضع الليلي</span>
            <Toggle checked={dark} onChange={setDark} label="الوضع الليلي" />
          </div>

          <div className="flex items-center gap-3 p-4">
            <span className="flex size-9 items-center justify-center rounded-lg bg-teal/10 text-teal">
              <Volume2 className="size-5" />
            </span>
            <span className="flex-1 font-medium text-foreground">تفعيل الصوت</span>
            <Toggle checked={soundOn} onChange={setSoundOn} label="تفعيل الصوت" />
          </div>
        </div>

        {/* font size */}
        <p className="mb-2 mt-6 text-sm font-bold text-muted-foreground">إمكانية الوصول</p>
        <div className="rounded-2xl bg-card p-4 ring-1 ring-border">
          <div className="mb-3 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-foreground">
              <Type className="size-5" />
            </span>
            <span className="font-medium text-foreground">حجم الخط</span>
          </div>
          <div className="flex rounded-xl bg-secondary p-1">
            {fontSizes.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFontSize(f.id)}
                className={cn(
                  "flex-1 rounded-lg py-2 text-sm font-medium transition-colors",
                  fontSize === f.id
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* privacy */}
        <p className="mb-2 mt-6 text-sm font-bold text-muted-foreground">الأمان</p>
        <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
          <button type="button" className="flex w-full items-center gap-3 p-4 text-right">
            <span className="flex size-9 items-center justify-center rounded-lg bg-success/10 text-success">
              <ShieldCheck className="size-5" />
            </span>
            <span className="flex-1 font-medium text-foreground">الخصوصية والأمان</span>
            <ChevronLeft className="size-4 text-muted-foreground" />
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Isharah AI · الإصدار ١.٠.٠
        </p>
      </div>
    </div>
  )
}
