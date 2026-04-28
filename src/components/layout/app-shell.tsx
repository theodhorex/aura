"use client"

import { motion } from "framer-motion"
import { MobileNav } from "@/components/layout/mobile-nav"
import { SidebarNav } from "@/components/layout/sidebar-nav"
import { WalletConnectButton } from "@/components/wallet/wallet-connect-button"

interface AppShellProps {
  title: string
  description: string
  children: React.ReactNode
}

export function AppShell({ title, description, children }: AppShellProps) {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background via-background to-muted/25">
      <div className="hidden md:fixed md:inset-y-0 md:flex md:w-72">
        <SidebarNav />
      </div>

      <div className="flex min-h-screen flex-col md:pl-72">
        <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur">
          <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-start gap-3">
              <MobileNav />
              <div className="min-w-0">
                <h1 className="truncate text-xl font-semibold tracking-tight">{title}</h1>
                <p className="truncate text-sm text-muted-foreground">{description}</p>
              </div>
            </div>

            <WalletConnectButton />
          </div>
        </header>

        <motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex-1 p-4 pb-8 sm:p-6"
        >
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </motion.main>
      </div>
    </div>
  )
}
