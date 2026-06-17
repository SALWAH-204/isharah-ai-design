"use client"

import { useState } from "react"
import {
  HelpingHand,
  HeartPulse,
  Ambulance,
  Hospital,
  MicOff,
  X,
} from "lucide-react"
import { ScreenHeader } from "../screen-header"

const emergencies = [
  { label: "أحتاج مساعدة", icon: HelpingHand, color: "bg-destructive" },
  { label: "أنا مريض", icon: HeartPulse, color: "bg-warning" },
  { label: "اتصل بالإسعاف", icon: Ambulance, color: "bg-destructive" },
  { label: "أين المستشفى؟", icon: Hospital, color: "bg-primary" },
  { label: "لا أستطيع الكلام", icon: MicOff, color: "bg-teal" },
]

export function EmergencyScreen() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="flex h-full flex-col bg-background">
      <ScreenHeader title="إشارات الطوارئ" back="home" />

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-8">
        <div className="rounded-2xl bg-destructive/10 p-4 text-center">
          <p className="text-sm font-medium text-destructive">
            اضغطي على الرسالة لعرضها بشكل كبير وسريع للآخرين
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          {emergencies.map((e) => {
            const Icon = e.icon
            return (
              <button
                key={e.label}
                type="button"
                onClick={() => setActive(e.label)}
                className={`flex items-center gap-4 rounded-3xl ${e.color} p-5 text-right text-white shadow-sm transition-transform active:scale-[0.98]`}
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-white/20">
                  <Icon className="size-8" />
                </span>
                <span className="flex-1 text-xl font-bold">{e.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Large display overlay */}
      {active && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-destructive px-8 text-center text-white">
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute left-5 top-6 flex size-11 items-center justify-center rounded-full bg-white/20"
            aria-label="إغلاق"
          >
            <X className="size-6" />
          </button>
          <p className="text-balance text-5xl font-bold leading-tight">{active}</p>
          <p className="mt-6 text-lg text-white/80">أظهري هذه الشاشة لمن حولك</p>
        </div>
      )}
    </div>
  )
}
