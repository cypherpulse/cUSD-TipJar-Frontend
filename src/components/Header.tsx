import { ConnectWalletButton } from './ConnectWalletButton'
import { useCeloNetwork } from '@/hooks/useCeloNetwork'
import { Coins, AlertTriangle } from 'lucide-react'

export function Header() {
  const { isConnected, wrongNetwork, isOnCeloSepolia } = useCeloNetwork()

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Coins className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">cTipJar</h1>
              <p className="text-xs text-muted-foreground">cUSD Tips on Celo</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isConnected && (
              <div className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                isOnCeloSepolia 
                  ? 'bg-primary/20 text-primary' 
                  : 'bg-destructive/20 text-destructive'
              }`}>
                {isOnCeloSepolia ? 'Celo Sepolia' : 'Wrong Network'}
              </div>
            )}
            <ConnectWalletButton />
          </div>
        </div>

        {wrongNetwork && (
          <div className="mt-3 flex items-center gap-2 bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-2 text-sm text-destructive">
            <AlertTriangle className="w-4 h-4" />
            <span>Please switch to Celo Sepolia testnet to use this dApp</span>
          </div>
        )}
      </div>
    </header>
  )
}
