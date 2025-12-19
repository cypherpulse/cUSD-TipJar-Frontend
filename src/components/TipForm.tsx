import { useState } from 'react'
import { useTipJar } from '@/hooks/useTipJar'
import { useCeloNetwork } from '@/hooks/useCeloNetwork'
import { parseCUSD, formatCUSD, isValidAmount } from '@/lib/format'
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

export function TipForm() {
  const [amount, setAmount] = useState('')
  const { isConnected, wrongNetwork } = useCeloNetwork()
  const { 
    sendTip, 
    isApproving, 
    isTipping, 
    tipStep, 
    errorMessage, 
    resetTipState,
    userCusdBalance 
  } = useTipJar()

  const isLoading = isApproving || isTipping
  const isDisabled = !isConnected || wrongNetwork || !isValidAmount(amount) || isLoading

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isDisabled) return
    
    const amountWei = parseCUSD(amount)
    if (amountWei > BigInt(0)) {
      await sendTip(amountWei)
    }
  }

  const handleReset = () => {
    setAmount('')
    resetTipState()
  }

  const quickAmounts = ['1', '5', '10', '25']

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
          <Send className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Send a Tip</h2>
          <p className="text-sm text-muted-foreground">Support with cUSD</p>
        </div>
      </div>

      {tipStep === 'success' ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Tip Sent!</h3>
            <p className="text-sm text-muted-foreground">Thank you for your support</p>
          </div>
          <button onClick={handleReset} className="btn-secondary">
            Send Another Tip
          </button>
        </div>
      ) : tipStep === 'error' ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-destructive/20 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Transaction Failed</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              {errorMessage || 'Something went wrong'}
            </p>
          </div>
          <button onClick={handleReset} className="btn-secondary">
            Try Again
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Quick amounts */}
          <div className="flex gap-2">
            {quickAmounts.map((qa) => (
              <button
                key={qa}
                type="button"
                onClick={() => setAmount(qa)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  amount === qa 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'
                }`}
              >
                {qa} cUSD
              </button>
            ))}
          </div>

          {/* Amount input */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Amount (cUSD)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount..."
              className="input-field"
              disabled={isLoading}
            />
            {isConnected && (
              <p className="text-xs text-muted-foreground">
                Balance: {formatCUSD(userCusdBalance)} cUSD
              </p>
            )}
          </div>

          {/* Status messages */}
          {!isConnected && (
            <p className="text-sm text-muted-foreground text-center py-2">
              Connect your wallet to send tips
            </p>
          )}

          {wrongNetwork && (
            <p className="text-sm text-destructive text-center py-2">
              Switch to Celo Sepolia to continue
            </p>
          )}

          {/* Loading state */}
          {isLoading && (
            <div className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>
                {tipStep === 'approving' ? 'Approving cUSD...' : 'Sending tip...'}
              </span>
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={isDisabled}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Tip
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}
