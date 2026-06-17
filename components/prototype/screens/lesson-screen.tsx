"use client"

import { useState } from "react"
import Image from "next/image"
import { Camera, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScreenHeader } from "../screen-header"
import { useApp } from "../app-context"

const words = ["سلام", "أهلاً", "مع السلامة", "صباح الخير"]

export function LessonScreen() {
  const { navigate, lessonTitle } = useApp()
  const [step, setStep] = useState(0)
  const total = words.length
  const word = words[step]
  const isLast = step === total - 1

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader title={`درس: ${lessonTitle || "التحية"}`} back="learn" />

      {/* progress bar */}
      <div className="px-5 pb-4">
        <div className="flex h-2 w-full gap-1.5">
          {words.map((_, i) => (
            <span
              key={i}
              className={`h-full flex-1 rounded-full ${
                i <= step ? "bg-primary" : "bg-secondary"
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {step + 1} من {total}
        </p>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-6">
        <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-border">
          <div className="relative aspect-square w-full bg-gradient-to-b from-primary/10 to-teal/10">
            <Image
              src="/avatar-signing.png"
              alt={`إشارة كلمة ${word}`}
              fill
              className="object-cover"
            />
            <button
              type="button"
              className="absolute bottom-4 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
              aria-label="تشغيل"
            >
              <Play className="size-6" />
            </button>
          </div>
        </div>

        <div className="mt-5 text-center">
          <p className="text-sm text-muted-foreground">الكلمة</p>
          <h2 className="mt-1 text-4xl font-bold text-foreground">{word}</h2>
          <p className="mx-auto mt-3 max-w-[280px] text-pretty text-sm leading-relaxed text-muted-foreground">
            حرّكي يدك المفتوحة من جبهتك للأمام بحركة بسيطة لتأدية إشارة «{word}».
          </p>
        </div>

        <Button
          variant="outline"
          size="lg"
          className="mt-6 h-12 w-full gap-2 rounded-xl border-teal/40 text-base text-teal hover:bg-teal/10"
          onClick={() => navigate("sign-to-text")}
        >
          <Camera className="size-5" />
          جرّبي الآن بالكاميرا
        </Button>
      </div>

      <div className="border-t border-border bg-card px-5 py-4 pb-7">
        <Button
          size="lg"
          className="h-12 w-full gap-2 rounded-xl text-base"
          onClick={() => {
            if (isLast) navigate("quiz")
            else setStep((s) => s + 1)
          }}
        >
          {isLast ? "ابدئي الاختبار" : "التالي"}
          <ChevronRight className="size-5 -scale-x-100" />
        </Button>
      </div>
    </div>
  )
}
