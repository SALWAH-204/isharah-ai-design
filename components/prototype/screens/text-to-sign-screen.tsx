"use client"

import { useState } from "react"
import Image from "next/image"
import {
  RotateCcw,
  Gauge,
  Save,
  Share2,
  Play,
  Pause,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ScreenHeader } from "../screen-header"
import { BottomNav } from "../bottom-nav"

type Speed = "slow" | "medium" | "fast"
type Lang = "ar" | "en"

const speeds: { id: Speed; label: string }[] = [
  { id: "slow", label: "بطيء" },
  { id: "medium", label: "متوسط" },
  { id: "fast", label: "سريع" },
]

export function TextToSignScreen() {
  const [text, setText] = useState("")
  const [result, setResult] = useState(false)
  const [loading, setLoading] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState<Speed>("medium")
  const [lang, setLang] = useState<Lang>("ar")

  function translate() {
    if (!text.trim()) return
    setLoading(true)
    setResult(false)
    setTimeout(() => {
      setLoading(false)
      setResult(true)
      setPlaying(true)
    }, 1400)
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader
        title="نص إلى لغة إشارة"
        back="home"
        action={
          <div className="flex rounded-full bg-secondary p-0.5 text-sm font-medium">
            {(["ar", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={cn(
                  "rounded-full px-3 py-1 transition-colors",
                  lang === l
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground",
                )}
              >
                {l === "ar" ? "عربي" : "EN"}
              </button>
            ))}
          </div>
        }
      />

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28">
        {/* Input */}
        <div className="rounded-2xl border border-input bg-card p-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="اكتبي النص هنا..."
            rows={3}
            className="w-full resize-none bg-transparent text-base leading-relaxed outline-none placeholder:text-muted-foreground"
          />
          <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
            <span className="text-xs text-muted-foreground">{text.length} حرف</span>
            <div className="flex gap-2">
              {["شكرًا", "كيف حالك؟", "صباح الخير"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setText(s)}
                  className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button
          size="lg"
          className="mt-4 h-12 w-full rounded-xl text-base"
          disabled={!text.trim() || loading}
          onClick={translate}
        >
          <Sparkles className="size-5" />
          ترجم إلى لغة إشارة
        </Button>

        {/* Speed selector */}
        <div className="mt-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
            <Gauge className="size-4 text-muted-foreground" />
            سرعة الإشارة
          </div>
          <div className="flex rounded-xl bg-secondary p-1">
            {speeds.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpeed(s.id)}
                className={cn(
                  "flex-1 rounded-lg py-2 text-sm font-medium transition-colors",
                  speed === s.id
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Result states */}
        <div className="mt-6">
          {loading && (
            <div className="flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-3xl bg-secondary">
              <span className="size-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
              <p className="text-sm font-medium text-muted-foreground">
                جارٍ إنشاء الإشارة...
              </p>
            </div>
          )}

          {!loading && !result && (
            <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-border bg-secondary/50 px-8 text-center">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
                <Sparkles className="size-7" />
              </span>
              <p className="text-sm text-muted-foreground">
                اكتبي جملة واضغطي على «ترجم» لتظهر هنا بلغة الإشارة.
              </p>
            </div>
          )}

          {!loading && result && (
            <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-border">
              <div className="relative aspect-square w-full bg-gradient-to-b from-primary/10 to-teal/10">
                <Image
                  src="/avatar-signing.png"
                  alt="أفاتار يؤدي الإشارة"
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="absolute bottom-4 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
                  aria-label={playing ? "إيقاف مؤقت" : "تشغيل"}
                >
                  {playing ? <Pause className="size-6" /> : <Play className="size-6" />}
                </button>
                <span className="absolute right-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground">
                  {text}
                </span>
              </div>
              <div className="grid grid-cols-4 divide-x divide-x-reverse divide-border border-t border-border">
                {[
                  { icon: RotateCcw, label: "إعادة" },
                  { icon: Gauge, label: "إبطاء" },
                  { icon: Save, label: "حفظ" },
                  { icon: Share2, label: "مشاركة" },
                ].map((b) => {
                  const Icon = b.icon
                  return (
                    <button
                      key={b.label}
                      type="button"
                      className="flex flex-col items-center gap-1 py-3 text-muted-foreground transition-colors hover:text-primary"
                    >
                      <Icon className="size-5" />
                      <span className="text-xs font-medium">{b.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
