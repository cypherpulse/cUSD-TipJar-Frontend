import { createAppKit } from '@reown/appkit/react'
import { WagmiProvider } from 'wagmi'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { AppKitNetwork } from '@reown/appkit/networks'
import { REOWN_PROJECT_ID, CELO_SEPOLIA_CHAIN_ID } from '@/lib/constants'

// Celo Sepolia Testnet configuration
export const celoSepolia: AppKitNetwork = {
  id: CELO_SEPOLIA_CHAIN_ID,
  name: 'Celo Sepolia',
  nativeCurrency: { 
    name: 'CELO', 
    symbol: 'CELO', 
    decimals: 18 
  },
  rpcUrls: { 
    default: { 
      http: ['https://forno.celo-sepolia.celo-testnet.org'] 
    } 
  },
  blockExplorers: { 
    default: { 
      name: 'Celo Sepolia Blockscout',
      url: 'https://celo-sepolia.blockscout.com' 
    } 
  },
}

const queryClient = new QueryClient()

const projectId = REOWN_PROJECT_ID

const metadata = {
  name: 'cTipJar',
  description: 'Send and receive tips in cUSD on Celo',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://ctipjar.app',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

const networks: [AppKitNetwork, ...AppKitNetwork[]] = [celoSepolia]

const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId,
  ssr: false
})

createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  features: { 
    analytics: true,
    email: false,
    socials: false
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#10b981',
    '--w3m-border-radius-master': '12px'
  }
})

export function AppKitProvider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
