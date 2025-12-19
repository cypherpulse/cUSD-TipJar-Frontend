import { formatUnits, parseUnits } from 'viem'
import { CUSD_DECIMALS } from './constants'

export function formatCUSD(amount: bigint): string {
  const formatted = formatUnits(amount, CUSD_DECIMALS)
  const num = parseFloat(formatted)
  
  if (num === 0) return '0'
  if (num < 0.001) return '< 0.001'
  if (num < 1) return num.toFixed(4)
  if (num < 1000) return num.toFixed(2)
  
  return num.toLocaleString('en-US', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })
}

export function parseCUSD(amount: string): bigint {
  try {
    return parseUnits(amount, CUSD_DECIMALS)
  } catch {
    return BigInt(0)
  }
}

export function shortenAddress(address: string, chars = 4): string {
  if (!address) return ''
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`
}

export function isValidAmount(amount: string): boolean {
  if (!amount || amount.trim() === '') return false
  const num = parseFloat(amount)
  return !isNaN(num) && num > 0
}
