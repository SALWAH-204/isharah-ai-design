"use client"

import { Mail, Lock, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HandLogo } from "../hand-logo"
import { useApp, useT } from "../app-context"

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z"
      />
    </svg>
  )
}

export function LoginScreen() {
  const { navigate, lang } = useApp()
  const t = useT()

  return (
    <div className="flex h-full flex-col bg-background px-6 pb-8 pt-6">
      <button
        type="button"
        onClick={() => navigate("onboarding")}
        className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground"
        aria-label={t.common.back}
      >
        <ArrowLeft className={lang === "ar" ? "size-5 -scale-x-100" : "size-5"} />
      </button>

      <div className="mt-6 flex flex-col items-center text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <HandLogo className="size-9 text-primary-foreground" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-foreground">{t.login.welcome}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.login.subtitle}</p>
      </div>

      <form
        className="mt-8 flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          navigate("home")
        }}
      >
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            {t.login.email}
          </label>
          <div className="flex items-center gap-3 rounded-xl border border-input bg-card px-4 focus-within:border-primary">
            <Mail className="size-5 shrink-0 text-muted-foreground" />
            <input
              type="email"
              dir="ltr"
              defaultValue="salwa@example.com"
              placeholder="name@email.com"
              className="h-12 flex-1 bg-transparent text-start text-base outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            {t.login.password}
          </label>
          <div className="flex items-center gap-3 rounded-xl border border-input bg-card px-4 focus-within:border-primary">
            <Lock className="size-5 shrink-0 text-muted-foreground" />
            <input
              type="password"
              dir="ltr"
              defaultValue="123456"
              className="h-12 flex-1 bg-transparent text-start text-base outline-none"
            />
          </div>
        </div>

        <Button type="submit" size="lg" className="mt-2 h-12 w-full rounded-xl text-base">
          {t.login.signIn}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">{t.login.or}</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button
        variant="outline"
        size="lg"
        className="h-12 w-full gap-3 rounded-xl text-base"
        onClick={() => navigate("home")}
      >
        <GoogleIcon />
        {t.login.google}
      </Button>

      <Button
        variant="ghost"
        size="lg"
        className="mt-3 h-12 w-full rounded-xl text-base text-primary"
        onClick={() => navigate("home")}
      >
        {t.login.guest}
      </Button>
    </div>
  )
}
