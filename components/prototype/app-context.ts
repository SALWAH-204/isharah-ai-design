"use client"

import { createContext, useContext } from "react"
import { getT, type Lang } from "./i18n"

export type { Lang }

export type ScreenId =
  | "splash"
  | "onboarding"
  | "login"
  | "home"
  | "text-to-sign"
  | "sign-to-text"
  | "learn"
  | "lesson"
  | "quiz"
  | "profile"
  | "settings"
  | "emergency"

export type Tab = "home" | "translate" | "learn" | "profile"

export type FontSize = "small" | "medium" | "large"

export interface AppState {
  screen: ScreenId
  dark: boolean
  fontSize: FontSize
  soundOn: boolean
  lang: Lang
  navigate: (s: ScreenId) => void
  setDark: (v: boolean) => void
  setFontSize: (v: FontSize) => void
  setSoundOn: (v: boolean) => void
  setLang: (v: Lang) => void
  lessonTitle: string
  openLesson: (title: string) => void
}

export const AppContext = createContext<AppState | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppContext")
  return ctx
}

/** Convenience hook to read the translation dictionary for the active language. */
export function useT() {
  const { lang } = useApp()
  return getT(lang)
}
