import { useTipJar } from '@/hooks/useTipJar'
import { useCeloNetwork } from '@/hooks/useCeloNetwork'
import { formatCUSD, shortenAddress } from '@/lib/format'
import { Wallet, TrendingUp, User, DollarSign, Search } from 'lucide-react'
import { useState } from 'react'

export function StatsCard() {
  const { isConnected } = useCeloNetwork()
  const { totalReceived, userTips, owner, cusdAddress, contractBalance, queriedTips, setQueryAddress } = useTipJar()
  const [searchAddress, setSearchAddress] = useState('')

  return (
    <div className="glass-card rounded-2xl p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <DollarSign className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Tip Jar Stats</h2>
          <p className="text-sm text-muted-foreground">Real-time cUSD metrics</p>
        </div>
      </div>

      <div className="grid gap-4">
        {/* Owner */}
        <div className="bg-secondary/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-muted-foreground" />
            <span className="stat-label">Jar Owner</span>
          </div>
          <p className="font-mono text-sm text-foreground">
            {owner ? shortenAddress(owner) : '---'}
          </p>
        </div>

        {/* cUSD Address */}
        <div className="bg-secondary/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <span className="stat-label">cUSD Contract</span>
          </div>
          <p className="font-mono text-sm text-foreground">
            {cusdAddress ? shortenAddress(cusdAddress) : '---'}
          </p>
        </div>

        {/* Total Received */}
        <div className="bg-secondary/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            <span className="stat-label">Total Received</span>
          </div>
          <p className="stat-value">{formatCUSD(totalReceived)} cUSD</p>
        </div>

        {/* Contract Balance */}
        <div className="bg-secondary/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-4 h-4 text-muted-foreground" />
            <span className="stat-label">Current Balance</span>
          </div>
          <p className="stat-value">{formatCUSD(contractBalance)} cUSD</p>
        </div>

        {/* Query Tips from Address */}
        <div className="bg-secondary/50 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <span className="stat-label">Check Tips from Address</span>
          </div>
          <input
            type="text"
            value={searchAddress}
            onChange={(e) => {
              setSearchAddress(e.target.value)
              setQueryAddress(e.target.value as `0x${string}`)
            }}
            placeholder="0x..."
            className="input-field text-sm"
          />
          {searchAddress && (
            <p className="stat-value text-sm">{formatCUSD(queriedTips)} cUSD</p>
          )}
        </div>

        {/* User Tips */}
        {isConnected && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="stat-label text-primary">Your Total Tips</span>
            </div>
            <p className="stat-value">{formatCUSD(userTips)} cUSD</p>
          </div>
        )}
      </div>
    </div>
  )
}
