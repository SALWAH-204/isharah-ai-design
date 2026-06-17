"use client"

import { useState } from "react"
import {
  Camera,
  Copy,
  Volume2,
  RotateCcw,
  CheckCircle2,
  ScanLine,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScreenHeader } from "../screen-header"
import { BottomNav } from "../bottom-nav"

type Phase = "idle" | "analyzing" | "result"

export function SignToTextScreen() {
  const [phase, setPhase] = useState<Phase>("idle")

  function start() {
    setPhase("analyzing")
    setTimeout(() => setPhase("result"), 2200)
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader title="إشارة إلى نص" back="home" />

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28">
        {/* Camera viewport */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-[#0b1120]">
          {/* simulated camera scene */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950" />

          {/* hand guide frame */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`relative size-48 rounded-3xl border-2 border-dashed transition-colors ${
                phase === "analyzing" ? "border-teal" : "border-white/50"
              }`}
            >
              <Camera className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-white/30" />
              {/* corner accents */}
              {["right-0 top-0", "left-0 top-0", "right-0 bottom-0", "left-0 bottom-0"].map(
                (pos) => (
                  <span
                    key={pos}
                    className={`absolute ${pos} size-5 border-teal`}
                  />
                ),
              )}
            </div>
          </div>

          {/* scanning line */}
          {phase === "analyzing" && (
            <div className="absolute inset-x-8 top-1/4 flex flex-col items-center gap-3">
              <ScanLine className="size-8 animate-pulse text-teal" />
            </div>
          )}

          {/* hint text */}
          <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-1 px-6 text-center">
            {phase === "idle" && (
              <p className="rounded-full bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                ضعي يديك داخل الإطار
              </p>
            )}
            {phase === "analyzing" && (
              <p className="flex items-center gap-2 rounded-full bg-teal/90 px-4 py-2 text-sm font-medium text-white">
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                جارٍ تحليل الإشارة...
              </p>
            )}
          </div>

          {/* recording dot */}
          {phase === "analyzing" && (
            <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-white">
              <span className="size-2 animate-pulse rounded-full bg-destructive" />
              تسجيل
            </span>
          )}
        </div>

        {/* Controls / result */}
        {phase === "idle" && (
          <Button
            size="lg"
            className="mt-5 h-12 w-full rounded-xl bg-teal text-base text-teal-foreground hover:bg-teal/90"
            onClick={start}
          >
            <Camera className="size-5" />
            بدء التسجيل
          </Button>
        )}

        {phase === "analyzing" && (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            حافظي على ثبات يديك داخل الإطار...
          </p>
        )}

        {phase === "result" && (
          <div className="mt-5">
            <div className="rounded-3xl bg-card p-5 ring-1 ring-border">
              <div className="flex items-center gap-2 text-success">
                <CheckCircle2 className="size-5" />
                <span className="text-sm font-medium">تم التعرف بنجاح</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">النص المكتشف:</p>
              <p className="mt-1 text-3xl font-bold text-foreground">شكرًا</p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <button
                type="button"
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-card p-3.5 text-muted-foreground ring-1 ring-border transition-colors hover:text-primary"
              >
                <Copy className="size-5" />
                <span className="text-xs font-medium">نسخ النص</span>
              </button>
              <button
                type="button"
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-primary p-3.5 text-primary-foreground"
              >
                <Volume2 className="size-5" />
                <span className="text-xs font-medium">تحويل لصوت</span>
              </button>
              <button
                type="button"
                onClick={() => setPhase("idle")}
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-card p-3.5 text-muted-foreground ring-1 ring-border transition-colors hover:text-primary"
              >
                <RotateCcw className="size-5" />
                <span className="text-xs font-medium">إعادة المحاولة</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
