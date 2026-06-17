"use client"

import { Home, Languages, GraduationCap, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp, type Tab, type ScreenId } from "./app-context"

const items: { tab: Tab; label: string; icon: typeof Home; screen: ScreenId }[] = [
  { tab: "home", label: "الرئيسية", icon: Home, screen: "home" },
  { tab: "translate", label: "الترجمة", icon: Languages, screen: "text-to-sign" },
  { tab: "learn", label: "التعلم", icon: GraduationCap, screen: "learn" },
  { tab: "profile", label: "الحساب", icon: User, screen: "profile" },
]

const tabForScreen: Record<string, Tab> = {
  home: "home",
  "text-to-sign": "translate",
  "sign-to-text": "translate",
  learn: "learn",
  lesson: "learn",
  quiz: "learn",
  profile: "profile",
  settings: "profile",
}

export function BottomNav() {
  const { screen, navigate } = useApp()
  const active = tabForScreen[screen]

  return (
    <nav className="absolute inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 backdrop-blur-md">
      <ul className="flex items-stretch justify-around px-2 pb-6 pt-2">
        {items.map(({ tab, label, icon: Icon, screen: target }) => {
          const isActive = active === tab
          return (
            <li key={tab} className="flex-1">
              <button
                type="button"
                onClick={() => navigate(target)}
                aria-current={isActive ? "page" : undefined}
                className="flex w-full flex-col items-center gap-1 rounded-xl py-1.5 transition-colors"
              >
                <span
                  className={cn(
                    "flex h-9 w-12 items-center justify-center rounded-full transition-colors",
                    isActive ? "bg-primary/10 text-primary" : "text-muted-foreground",
                  )}
                >
                  <Icon className="size-5" strokeWidth={isActive ? 2.4 : 2} />
                </span>
                <span
                  className={cn(
                    "text-[11px] font-medium",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
