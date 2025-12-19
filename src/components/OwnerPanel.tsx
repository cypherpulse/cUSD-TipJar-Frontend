import { useState } from 'react'
import { useTipJar } from '@/hooks/useTipJar'
import { parseCUSD, formatCUSD, isValidAmount } from '@/lib/format'
import { Shield, Wallet, Loader2, ArrowDownToLine } from 'lucide-react'

export function OwnerPanel() {
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const { 
    isOwner, 
    contractBalance, 
    withdraw, 
    withdrawAll, 
    isWithdrawing, 
    isWithdrawingAll 
  } = useTipJar()

  if (!isOwner) return null

  const isLoading = isWithdrawing || isWithdrawingAll
  const hasBalance = contractBalance > BigInt(0)

  const handleWithdraw = () => {
    if (!isValidAmount(withdrawAmount)) return
    const amountWei = parseCUSD(withdrawAmount)
    if (amountWei > BigInt(0)) {
      withdraw(amountWei)
      setWithdrawAmount('')
    }
  }

  const handleWithdrawAll = () => {
    if (!hasBalance) return
    withdrawAll()
  }

  return (
    <div className="glass-card rounded-2xl p-6 border-2 border-primary/30">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Owner Controls</h2>
          <p className="text-sm text-muted-foreground">Manage your tip jar</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Current balance */}
        <div className="bg-secondary/50 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Available to withdraw</span>
          </div>
          <span className="font-mono font-semibold text-foreground">
            {formatCUSD(contractBalance)} cUSD
          </span>
        </div>

        {/* Withdraw specific amount */}
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground">Withdraw Amount (cUSD)</label>
          <div className="flex gap-2">
            <input
              type="number"
              step="0.01"
              min="0"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="Enter amount..."
              className="input-field flex-1"
              disabled={isLoading || !hasBalance}
            />
            <button
              onClick={handleWithdraw}
              disabled={isLoading || !isValidAmount(withdrawAmount) || !hasBalance}
              className="btn-secondary flex items-center gap-2"
            >
              {isWithdrawing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ArrowDownToLine className="w-4 h-4" />
              )}
              Withdraw
            </button>
          </div>
        </div>

        {/* Withdraw all */}
        <button
          onClick={handleWithdrawAll}
          disabled={isLoading || !hasBalance}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {isWithdrawingAll ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <ArrowDownToLine className="w-5 h-5" />
              Withdraw All ({formatCUSD(contractBalance)} cUSD)
            </>
          )}
        </button>

        {!hasBalance && (
          <p className="text-sm text-muted-foreground text-center">
            No funds available to withdraw
          </p>
        )}
      </div>
    </div>
  )
}
