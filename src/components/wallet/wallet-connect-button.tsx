"use client"

import { LogOutIcon, WalletIcon } from "lucide-react"
import { useWalletStore } from "@/store/wallet-store"
import { Button } from "@/components/ui/button"

function formatAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function WalletConnectButton() {
  const connected = useWalletStore((state) => state.connected)
  const address = useWalletStore((state) => state.address)
  const connect = useWalletStore((state) => state.connect)
  const disconnect = useWalletStore((state) => state.disconnect)

  if (connected && address) {
    return (
      <Button
        variant="outline"
        className="rounded-xl border-border/70 bg-card"
        onClick={disconnect}
      >
        <LogOutIcon className="size-4" />
        {formatAddress(address)}
      </Button>
    )
  }

  return (
    <Button onClick={connect} className="rounded-xl shadow-sm shadow-primary/30">
      <WalletIcon className="size-4" />
      Connect Wallet
    </Button>
  )
}
