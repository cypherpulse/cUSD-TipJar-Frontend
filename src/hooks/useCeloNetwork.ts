import { useAccount, useChainId } from 'wagmi'
import { CELO_SEPOLIA_CHAIN_ID } from '@/lib/constants'

export function useCeloNetwork() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  
  const isOnCeloSepolia = chainId === CELO_SEPOLIA_CHAIN_ID
  const wrongNetwork = isConnected && !isOnCeloSepolia

  return {
    address,
    isConnected,
    chainId,
    isOnCeloSepolia,
    wrongNetwork
  }
}
