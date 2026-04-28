"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { APP_NAME, APP_TAGLINE, NAV_ITEMS } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface SidebarNavProps {
  onNavigate?: () => void
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <aside className="flex h-full w-full flex-col border-r border-border/70 bg-card/80 backdrop-blur">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-3 border-b border-border/70 px-5 py-5"
      >
        <div className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-sm font-semibold text-white shadow-md shadow-emerald-600/30">
          A
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-wide">{APP_NAME}</p>
          <p className="truncate text-xs text-muted-foreground">{APP_TAGLINE}</p>
        </div>
      </Link>

      <nav className="space-y-2 p-4">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`)

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="size-4" />
              {item.title}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
