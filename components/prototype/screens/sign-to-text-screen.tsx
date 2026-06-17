"use client"

import { useEffect, useRef, useState } from "react"
import {
  Camera,
  Copy,
  Volume2,
  RotateCcw,
  CheckCircle2,
  ScanLine,
  Square,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScreenHeader } from "../screen-header"
import { BottomNav } from "../bottom-nav"
import { useApp, useT } from "../app-context"

type Phase = "idle" | "recording" | "analyzing" | "result"

export function SignToTextScreen() {
  const { lang } = useApp()
  const t = useT()
  const detectedText = t.signToText.detected
  const [phase, setPhase] = useState<Phase>("idle")
  const [seconds, setSeconds] = useState(0)
  const [speaking, setSpeaking] = useState(false)
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // recording timer
  useEffect(() => {
    if (phase === "recording") {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [phase])

  // stop any speech when leaving the screen
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  function startRecording() {
    setSeconds(0)
    setPhase("recording")
  }

  function stopRecording() {
    setPhase("analyzing")
    setTimeout(() => setPhase("result"), 2200)
  }

  function reset() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
    }
    setSpeaking(false)
    setSeconds(0)
    setPhase("idle")
  }

  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(detectedText)
    utter.lang = lang === "ar" ? "ar-SA" : "en-US"
    utter.rate = 0.9
    utter.onstart = () => setSpeaking(true)
    utter.onend = () => setSpeaking(false)
    utter.onerror = () => setSpeaking(false)
    window.speechSynthesis.speak(utter)
  }

  function copyText() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(detectedText).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0")
  const ss = String(seconds % 60).padStart(2, "0")

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader title={t.signToText.title} back="home" />

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28">
        {/* Camera viewport */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-[#0b1120]">
          {/* simulated camera scene */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950" />

          {/* hand guide frame */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`relative size-48 rounded-3xl border-2 border-dashed transition-colors ${
                phase === "analyzing" || phase === "recording"
                  ? "border-teal"
                  : "border-white/50"
              }`}
            >
              <Camera className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-white/30" />
              {/* corner accents */}
              {["right-0 top-0", "left-0 top-0", "right-0 bottom-0", "left-0 bottom-0"].map(
                (pos) => (
                  <span key={pos} className={`absolute ${pos} size-5 border-teal`} />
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
                {t.signToText.idleHint}
              </p>
            )}
            {phase === "recording" && (
              <p className="rounded-full bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                {t.signToText.recordingHint}
              </p>
            )}
            {phase === "analyzing" && (
              <p className="flex items-center gap-2 rounded-full bg-teal/90 px-4 py-2 text-sm font-medium text-white">
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                {t.signToText.analyzingHint}
              </p>
            )}
          </div>

          {/* recording indicator */}
          {phase === "recording" && (
            <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-destructive/90 px-3 py-1.5 text-xs font-medium text-white">
              <span className="size-2 animate-pulse rounded-full bg-white" />
              {mm}:{ss}
            </span>
          )}
        </div>

        {/* Controls / result */}
        {phase === "idle" && (
          <Button
            size="lg"
            className="mt-5 h-12 w-full rounded-xl bg-teal text-base text-teal-foreground hover:bg-teal/90"
            onClick={startRecording}
          >
            <Camera className="size-5" />
            {t.signToText.startRecording}
          </Button>
        )}

        {phase === "recording" && (
          <Button
            size="lg"
            className="mt-5 h-12 w-full rounded-xl bg-destructive text-base text-white hover:bg-destructive/90"
            onClick={stopRecording}
          >
            <Square className="size-4 fill-current" />
            {t.signToText.stopAnalyze}
          </Button>
        )}

        {phase === "analyzing" && (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t.signToText.analyzingNote}
          </p>
        )}

        {phase === "result" && (
          <div className="mt-5">
            <div className="rounded-3xl bg-card p-5 ring-1 ring-border">
              <div className="flex items-center gap-2 text-success">
                <CheckCircle2 className="size-5" />
                <span className="text-sm font-medium">{t.signToText.success}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{t.signToText.detectedLabel}</p>
              <p className="mt-1 text-3xl font-bold text-foreground">{detectedText}</p>

              {/* prominent voice output */}
              <button
                type="button"
                onClick={speak}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
                  speaking
                    ? "bg-primary/90 text-primary-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {speaking ? (
                  <>
                    <span className="flex items-end gap-0.5">
                      <span className="h-3 w-1 animate-pulse rounded-full bg-current" />
                      <span className="h-4 w-1 animate-pulse rounded-full bg-current [animation-delay:120ms]" />
                      <span className="h-2.5 w-1 animate-pulse rounded-full bg-current [animation-delay:240ms]" />
                    </span>
                    {t.signToText.speaking}
                  </>
                ) : (
                  <>
                    <Volume2 className="size-5" />
                    {t.signToText.listen}
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={copyText}
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-card p-3.5 text-muted-foreground ring-1 ring-border transition-colors hover:text-primary"
              >
                {copied ? (
                  <Check className="size-5 text-success" />
                ) : (
                  <Copy className="size-5" />
                )}
                <span className="text-xs font-medium">
                  {copied ? t.signToText.copied : t.signToText.copy}
                </span>
              </button>
              <button
                type="button"
                onClick={reset}
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-card p-3.5 text-muted-foreground ring-1 ring-border transition-colors hover:text-primary"
              >
                <RotateCcw className="size-5" />
                <span className="text-xs font-medium">{t.signToText.retry}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
