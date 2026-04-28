import { create } from "zustand"
import { MOCK_CONNECTED_WALLET } from "@/lib/constants"
import type { WalletAddress } from "@/types"

interface WalletStoreState {
  connected: boolean
  address: WalletAddress | null
  connect: () => void
  disconnect: () => void
}

export const useWalletStore = create<WalletStoreState>((set) => ({
  connected: false,
  address: null,
  connect: () =>
    set({
      connected: true,
      address: MOCK_CONNECTED_WALLET,
    }),
  disconnect: () =>
    set({
      connected: false,
      address: null,
    }),
}))
