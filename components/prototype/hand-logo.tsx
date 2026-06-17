import { cn } from "@/lib/utils"

/**
 * Isharah AI brand mark — a simplified open-hand / sign gesture
 * rendered as an inline SVG so it scales crisply at any size.
 */
export function HandLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn("size-10", className)}
      aria-hidden="true"
    >
      <path
        d="M16 22V11.5a2.5 2.5 0 0 1 5 0V21"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 21V8.5a2.5 2.5 0 0 1 5 0V20.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 20.5V10a2.5 2.5 0 0 1 5 0v11"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 21v-7.5a2.5 2.5 0 0 1 5 0V27c0 6.5-4.5 12-12 12-4.4 0-7.4-1.9-9.7-5.2l-3.6-5.2a2.6 2.6 0 0 1 4-3.2L16 27"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
