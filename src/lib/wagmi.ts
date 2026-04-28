import { createConfig, http } from "wagmi"
import { injected } from "wagmi/connectors"
import { celo, celoAlfajores, mainnet, optimism } from "wagmi/chains"

export const supportedChains = [mainnet, optimism, celo, celoAlfajores] as const

export const wagmiConfig = createConfig({
  ssr: true,
  chains: supportedChains,
  connectors: [injected()],
  transports: {
    [mainnet.id]: http(),
    [optimism.id]: http(),
    [celo.id]: http(),
    [celoAlfajores.id]: http(),
  },
})
