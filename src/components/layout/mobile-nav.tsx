"use client"

import { MenuIcon } from "lucide-react"
import { useAppStore } from "@/store/app-store"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { SidebarNav } from "@/components/layout/sidebar-nav"

export function MobileNav() {
  const sidebarOpen = useAppStore((state) => state.sidebarOpen)
  const setSidebarOpen = useAppStore((state) => state.setSidebarOpen)

  return (
    <>
      <Button
        variant="outline"
        size="icon-sm"
        className="md:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <MenuIcon className="size-4" />
        <span className="sr-only">Open navigation</span>
      </Button>

      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-[18rem] border-border/70 bg-card p-0">
          <SidebarNav onNavigate={() => setSidebarOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  )
}
