import Link from "next/link"
import { cn } from "@/lib/utils"

type CTAButtonProps = {
  href: string
  children: React.ReactNode
  variant?: "primary" | "secondary" | "ghost"
  external?: boolean
  download?: boolean
  className?: string
  ariaLabel?: string
}

const variants = {
  primary:
    "bg-cyan-400 text-slate-950 shadow-[0_0_0_1px_rgba(125,211,252,0.4),0_12px_36px_rgba(56,189,248,0.18)] hover:bg-cyan-300",
  secondary:
    "bg-white/6 text-slate-100 border border-white/10 hover:bg-white/10 hover:border-white/20",
  ghost:
    "bg-transparent text-slate-200 border border-white/10 hover:bg-white/5 hover:border-white/20",
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  download = false,
  className,
  ariaLabel,
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
  const classNames = cn(base, variants[variant], className)

  if (external) {
    return (
      <a
        href={href}
        className={classNames}
        target="_blank"
        rel="noreferrer"
        aria-label={ariaLabel}
        download={download ? "" : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classNames} aria-label={ariaLabel} download={download ? "" : undefined}>
      {children}
    </Link>
  )
}
