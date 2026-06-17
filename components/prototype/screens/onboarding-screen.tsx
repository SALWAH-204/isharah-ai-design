"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useApp, useT } from "../app-context"

const images = [
  "/onboarding-text-to-sign.png",
  "/onboarding-sign-to-text.png",
  "/onboarding-learn.png",
]

export function OnboardingScreen() {
  const { navigate } = useApp()
  const t = useT()
  const slides = t.onboarding.slides
  const [index, setIndex] = useState(0)
  const isLast = index === slides.length - 1
  const slide = slides[index]

  return (
    <div className="flex h-full flex-col bg-background px-6 pb-8 pt-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => navigate("login")}
          className="text-sm font-medium text-muted-foreground"
        >
          {t.common.skip}
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative mb-8 flex aspect-square w-full max-w-[280px] items-center justify-center overflow-hidden rounded-[2rem] bg-secondary">
          <Image
            src={images[index] || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <h2 className="text-balance text-center text-2xl font-bold text-foreground">
          {slide.title}
        </h2>
        <p className="mt-3 max-w-[280px] text-pretty text-center text-base leading-relaxed text-muted-foreground">
          {slide.desc}
        </p>
      </div>

      <div className="mb-8 flex justify-center gap-2">
        {slides.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-6 bg-primary" : "w-2 bg-border",
            )}
          />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <Button
          size="lg"
          className="h-12 w-full rounded-xl text-base"
          onClick={() => (isLast ? navigate("login") : setIndex((i) => i + 1))}
        >
          {isLast ? t.onboarding.start : t.common.next}
        </Button>
        {!isLast && (
          <Button
            variant="ghost"
            size="lg"
            className="h-11 w-full rounded-xl text-base text-muted-foreground"
            onClick={() => navigate("login")}
          >
            {t.common.skip}
          </Button>
        )}
      </div>
    </div>
  )
}
