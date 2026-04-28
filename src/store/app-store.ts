import { create } from "zustand"
import type { ThemePreference } from "@/types"

interface AppStoreState {
  sidebarOpen: boolean
  theme: ThemePreference
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
  setTheme: (theme: ThemePreference) => void
}

export const useAppStore = create<AppStoreState>((set) => ({
  sidebarOpen: false,
  theme: "system",
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
}))
