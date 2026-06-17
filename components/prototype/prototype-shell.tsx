"use client"

import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import {
  AppContext,
  type ScreenId,
  type FontSize,
  type Lang,
} from "./app-context"
import { getT } from "./i18n"
import { SplashScreen } from "./screens/splash-screen"
import { OnboardingScreen } from "./screens/onboarding-screen"
import { LoginScreen } from "./screens/login-screen"
import { HomeScreen } from "./screens/home-screen"
import { TextToSignScreen } from "./screens/text-to-sign-screen"
import { SignToTextScreen } from "./screens/sign-to-text-screen"
import { LearnScreen } from "./screens/learn-screen"
import { LessonScreen } from "./screens/lesson-screen"
import { QuizScreen } from "./screens/quiz-screen"
import { ProfileScreen } from "./screens/profile-screen"
import { SettingsScreen } from "./screens/settings-screen"
import { EmergencyScreen } from "./screens/emergency-screen"

const screenOrder: ScreenId[] = [
  "splash",
  "onboarding",
  "login",
  "home",
  "text-to-sign",
  "sign-to-text",
  "learn",
  "lesson",
  "quiz",
  "profile",
  "settings",
  "emergency",
]

const fontScale: Record<FontSize, string> = {
  small: "text-[14px]",
  medium: "text-[16px]",
  large: "text-[18px]",
}

export function PrototypeShell() {
  const [screen, setScreen] = useState<ScreenId>("splash")
  const [dark, setDark] = useState(false)
  const [fontSize, setFontSize] = useState<FontSize>("medium")
  const [soundOn, setSoundOn] = useState(true)
  const [lang, setLang] = useState<Lang>("ar")
  const [lessonTitle, setLessonTitle] = useState("")

  const t = getT(lang)
  const dir = t.dir

  const value = useMemo(
    () => ({
      screen,
      dark,
      fontSize,
      soundOn,
      lang,
      navigate: setScreen,
      setDark,
      setFontSize,
      setSoundOn,
      setLang,
      lessonTitle,
      openLesson: setLessonTitle,
    }),
    [screen, dark, fontSize, soundOn, lang, lessonTitle],
  )

  return (
    <AppContext.Provider value={value}>
      <div className="flex min-h-screen flex-col items-center gap-6 bg-[#e8edf5] px-4 py-8 lg:flex-row lg:items-start lg:justify-center lg:gap-10 dark:bg-[#070b14]">
        {/* Screen navigator */}
        <aside className="w-full max-w-[420px] lg:sticky lg:top-8 lg:w-64" dir={dir}>
          <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-[#131c2e]">
            <h2 className="text-base font-bold text-[#0f172a] dark:text-white">
              {t.shell.title}
            </h2>
            <p className="mt-1 text-xs text-[#64748b]">{t.shell.hint}</p>

            {/* language switcher */}
            <div className="mt-4">
              <p className="mb-1.5 text-xs font-medium text-[#64748b]">
                {t.shell.langLabel}
              </p>
              <div className="flex rounded-xl bg-[#eef2f7] p-1 dark:bg-[#1e293b]">
                {(["ar", "en"] as Lang[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={cn(
                      "flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors",
                      lang === l
                        ? "bg-[#2563eb] text-white"
                        : "text-[#475569] dark:text-[#94a3b8]",
                    )}
                  >
                    {l === "ar" ? "العربية" : "English"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 lg:grid-cols-2">
              {screenOrder.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScreen(id)}
                  className={cn(
                    "rounded-xl px-2 py-2 text-xs font-medium transition-colors",
                    screen === id
                      ? "bg-[#2563eb] text-white"
                      : "bg-[#eef2f7] text-[#475569] dark:bg-[#1e293b] dark:text-[#94a3b8]",
                  )}
                >
                  {t.shellLabels[id]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="mt-4 w-full rounded-xl border border-[#e2e8f0] py-2 text-xs font-medium text-[#475569] dark:border-[#25324a] dark:text-[#94a3b8]"
            >
              {dark ? t.shell.dayMode : t.shell.nightMode}
            </button>
          </div>
        </aside>

        {/* Phone frame */}
        <div className={cn(dark && "dark")} dir={dir}>
          <div className="relative h-[820px] w-[390px] max-w-full overflow-hidden rounded-[3rem] border-[12px] border-[#0f172a] bg-background shadow-2xl dark:border-[#020409]">
            {/* notch */}
            <div className="absolute left-1/2 top-0 z-40 h-6 w-36 -translate-x-1/2 rounded-b-2xl bg-[#0f172a] dark:bg-[#020409]" />
            {/* status bar */}
            <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-7 pt-2 text-[11px] font-semibold text-foreground">
              <span>9:41</span>
              <span className="opacity-0">.</span>
              <span className="flex items-center gap-1">
                <span className="text-[10px]">5G</span>
                <span className="inline-block h-2.5 w-5 rounded-[3px] border border-current">
                  <span className="block h-full w-3/4 rounded-[1px] bg-current" />
                </span>
              </span>
            </div>

            <div className={cn("h-full pt-7", fontScale[fontSize])}>
              <Screen id={screen} />
            </div>
          </div>
        </div>
      </div>
    </AppContext.Provider>
  )
}

function Screen({ id }: { id: ScreenId }) {
  switch (id) {
    case "splash":
      return <SplashScreen />
    case "onboarding":
      return <OnboardingScreen />
    case "login":
      return <LoginScreen />
    case "home":
      return <HomeScreen />
    case "text-to-sign":
      return <TextToSignScreen />
    case "sign-to-text":
      return <SignToTextScreen />
    case "learn":
      return <LearnScreen />
    case "lesson":
      return <LessonScreen />
    case "quiz":
      return <QuizScreen />
    case "profile":
      return <ProfileScreen />
    case "settings":
      return <SettingsScreen />
    case "emergency":
      return <EmergencyScreen />
    default:
      return <HomeScreen />
  }
}
