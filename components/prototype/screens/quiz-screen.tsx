"use client"

import { useState } from "react"
import Image from "next/image"
import { Check, X, Play, Award, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ScreenHeader } from "../screen-header"
import { useApp } from "../app-context"

interface Q {
  options: string[]
  correct: number
}

const questions: Q[] = [
  { options: ["سلام", "شكرًا", "نعم", "وداعًا"], correct: 0 },
  { options: ["ماء", "طعام", "أهلاً", "مدرسة"], correct: 2 },
  { options: ["أب", "أم", "أخ", "صديق"], correct: 1 },
]

export function QuizScreen() {
  const { navigate } = useApp()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = questions[index]
  const isCorrect = selected === q.correct

  function choose(i: number) {
    if (selected !== null) return
    setSelected(i)
    if (i === q.correct) setScore((s) => s + 1)
  }

  function next() {
    if (index === questions.length - 1) {
      setDone(true)
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
  }

  if (done) {
    return (
      <div className="flex h-full flex-col bg-background">
        <ScreenHeader title="النتيجة" back="learn" />
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <div className="flex size-28 items-center justify-center rounded-full bg-warning/15">
            <Award className="size-14 text-warning" />
          </div>
          <h2 className="mt-6 text-2xl font-bold text-foreground">أحسنتِ!</h2>
          <p className="mt-2 text-muted-foreground">
            أجبتِ على {score} من {questions.length} بشكل صحيح
          </p>

          <div className="mt-5 flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-primary">
            <Star className="size-5 fill-current" />
            <span className="font-bold">+{score * 20} نقطة</span>
          </div>

          <div className="mt-8 flex w-full flex-col gap-3">
            <Button
              size="lg"
              className="h-12 w-full rounded-xl text-base"
              onClick={() => navigate("learn")}
            >
              متابعة التعلم
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-12 w-full rounded-xl text-base"
              onClick={() => {
                setIndex(0)
                setSelected(null)
                setScore(0)
                setDone(false)
              }}
            >
              إعادة الاختبار
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader title="اختبار" back="learn" />

      <div className="px-5 pb-4">
        <div className="flex h-2 w-full gap-1.5">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`h-full flex-1 rounded-full ${i <= index ? "bg-primary" : "bg-secondary"}`}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          السؤال {index + 1} من {questions.length}
        </p>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-6">
        <h2 className="text-center text-lg font-bold text-foreground">
          ما معنى هذه الإشارة؟
        </h2>

        <div className="relative mx-auto mt-4 aspect-square w-full max-w-[240px] overflow-hidden rounded-3xl bg-gradient-to-b from-primary/10 to-teal/10 ring-1 ring-border">
          <Image src="/avatar-signing.png" alt="إشارة للاختبار" fill className="object-cover" />
          <button
            type="button"
            className="absolute bottom-3 left-1/2 flex size-11 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
            aria-label="تشغيل"
          >
            <Play className="size-5" />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {q.options.map((opt, i) => {
            const show = selected !== null
            const correct = i === q.correct
            const chosen = i === selected
            return (
              <button
                key={opt}
                type="button"
                onClick={() => choose(i)}
                className={cn(
                  "flex items-center justify-between rounded-2xl border-2 p-4 text-right text-base font-medium transition-colors",
                  !show && "border-border bg-card text-foreground",
                  show && correct && "border-success bg-success/10 text-success",
                  show && chosen && !correct && "border-destructive bg-destructive/10 text-destructive",
                  show && !correct && !chosen && "border-border bg-card text-muted-foreground",
                )}
              >
                {opt}
                {show && correct && <Check className="size-5" />}
                {show && chosen && !correct && <X className="size-5" />}
              </button>
            )
          })}
        </div>

        {selected !== null && (
          <div
            className={cn(
              "mt-4 rounded-2xl p-4 text-center text-sm font-medium",
              isCorrect ? "bg-success/10 text-success" : "bg-warning/10 text-warning",
            )}
          >
            {isCorrect ? "إجابة صحيحة! أحسنتِ." : "حاولي مرة أخرى في المرة القادمة."}
          </div>
        )}
      </div>

      {selected !== null && (
        <div className="border-t border-border bg-card px-5 py-4 pb-7">
          <Button size="lg" className="h-12 w-full rounded-xl text-base" onClick={next}>
            {index === questions.length - 1 ? "عرض النتيجة" : "السؤال التالي"}
          </Button>
        </div>
      )}
    </div>
  )
}
