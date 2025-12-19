import { useReadContract, useWriteContract, useWaitForTransactionReceipt, useAccount, useChainId } from 'wagmi'
import { cTipJarAbi } from '@/abi/cTipJarAbi'
import { erc20Abi } from '@/abi/erc20Abi'
import { TIP_JAR_ADDRESS, CUSD_ADDRESS, CELO_SEPOLIA_CHAIN_ID } from '@/lib/constants'
import { celoSepolia } from '@/config/appkit'
import { useState, useCallback } from 'react'

export function useTipJar() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const isOnCeloSepolia = chainId === CELO_SEPOLIA_CHAIN_ID
  
  const [tipStep, setTipStep] = useState<'idle' | 'approving' | 'tipping' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [queryAddress, setQueryAddress] = useState<`0x${string}` | ''>('')

  const { data: queriedTips } = useReadContract({
    address: TIP_JAR_ADDRESS,
    abi: cTipJarAbi,
    functionName: 'tipsFrom',
    args: queryAddress ? [queryAddress] : undefined,
    query: { enabled: isOnCeloSepolia && !!queryAddress }
  })

  // Read contract data
  const { data: totalReceived, refetch: refetchTotal } = useReadContract({
    address: TIP_JAR_ADDRESS,
    abi: cTipJarAbi,
    functionName: 'totalReceived',
    query: { enabled: isOnCeloSepolia }
  })

  const { data: owner } = useReadContract({
    address: TIP_JAR_ADDRESS,
    abi: cTipJarAbi,
    functionName: 'I_OWNER',
    query: { enabled: isOnCeloSepolia }
  })

  const { data: cusdAddress } = useReadContract({
    address: TIP_JAR_ADDRESS,
    abi: cTipJarAbi,
    functionName: 'I_CUSD',
    query: { enabled: isOnCeloSepolia }
  })

  const { data: userTips, refetch: refetchUserTips } = useReadContract({
    address: TIP_JAR_ADDRESS,
    abi: cTipJarAbi,
    functionName: 'tipsFrom',
    args: address ? [address] : undefined,
    query: { enabled: isOnCeloSepolia && !!address }
  })

  const { data: contractBalance, refetch: refetchBalance } = useReadContract({
    address: CUSD_ADDRESS,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: [TIP_JAR_ADDRESS],
    query: { enabled: isOnCeloSepolia }
  })

  const { data: userCusdBalance } = useReadContract({
    address: CUSD_ADDRESS,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: isOnCeloSepolia && !!address }
  })

  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    address: CUSD_ADDRESS,
    abi: erc20Abi,
    functionName: 'allowance',
    args: address ? [address, TIP_JAR_ADDRESS] : undefined,
    query: { enabled: isOnCeloSepolia && !!address }
  })

  const isOwner = address && owner && address.toLowerCase() === owner.toLowerCase()

  // Write functions
  const { writeContractAsync: writeApproveAsync, data: approveHash, isPending: isApproving } = useWriteContract()
  const { writeContractAsync: writeTipAsync, data: tipHash, isPending: isTipping } = useWriteContract()
  const { writeContractAsync: writeWithdrawAsync, data: withdrawHash, isPending: isWithdrawing } = useWriteContract()
  const { writeContractAsync: writeWithdrawAllAsync, data: withdrawAllHash, isPending: isWithdrawingAll } = useWriteContract()

  // Transaction receipts
  const { isLoading: isApproveConfirming, isSuccess: isApproveSuccess } = useWaitForTransactionReceipt({ hash: approveHash })
  const { isLoading: isTipConfirming, isSuccess: isTipSuccess } = useWaitForTransactionReceipt({ hash: tipHash })
  const { isLoading: isWithdrawConfirming, isSuccess: isWithdrawSuccess } = useWaitForTransactionReceipt({ hash: withdrawHash })
  const { isLoading: isWithdrawAllConfirming, isSuccess: isWithdrawAllSuccess } = useWaitForTransactionReceipt({ hash: withdrawAllHash })

  const refetchAll = useCallback(() => {
    refetchTotal()
    refetchUserTips()
    refetchBalance()
    refetchAllowance()
  }, [refetchTotal, refetchUserTips, refetchBalance, refetchAllowance])

  const sendTip = async (amountWei: bigint) => {
    if (!address || !isOnCeloSepolia) return

    setErrorMessage('')
    
    try {
      // Check if we need approval
      const currentAllowance = allowance ?? BigInt(0)
      
      if (currentAllowance < amountWei) {
        setTipStep('approving')
        await writeApproveAsync({
          address: CUSD_ADDRESS,
          abi: erc20Abi,
          functionName: 'approve',
          args: [TIP_JAR_ADDRESS, amountWei],
          account: address
        } as any)
        
        // Wait a bit for allowance to update
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
      
      // Send tip
      setTipStep('tipping')
      await writeTipAsync({
        address: TIP_JAR_ADDRESS,
        abi: cTipJarAbi,
        functionName: 'tip',
        args: [amountWei],
        account: address
      } as any)
      
      setTipStep('success')
      refetchAll()
    } catch (error: unknown) {
      setTipStep('error')
      const err = error as { shortMessage?: string; message?: string }
      setErrorMessage(err?.shortMessage || err?.message || 'Transaction failed')
    }
  }

  const withdraw = async (amountWei: bigint) => {
    if (!isOwner) return
    try {
      await writeWithdrawAsync({
        address: TIP_JAR_ADDRESS,
        abi: cTipJarAbi,
        functionName: 'withdraw',
        args: [amountWei],
        account: address
      } as any)
      refetchAll()
    } catch (error: unknown) {
      console.error('Withdraw error:', error)
    }
  }

  const withdrawAll = async () => {
    if (!isOwner) return
    try {
      await writeWithdrawAllAsync({
        address: TIP_JAR_ADDRESS,
        abi: cTipJarAbi,
        functionName: 'withdrawAll',
        account: address
      } as any)
      refetchAll()
    } catch (error: unknown) {
      console.error('Withdraw all error:', error)
    }
  }

  const resetTipState = () => {
    setTipStep('idle')
    setErrorMessage('')
  }

  return {
    // Read data
    totalReceived: totalReceived ?? BigInt(0),
    userTips: userTips ?? BigInt(0),
    owner,
    cusdAddress,
    contractBalance: contractBalance ?? BigInt(0),
    userCusdBalance: userCusdBalance ?? BigInt(0),
    queriedTips: queriedTips ?? BigInt(0),
    isOwner,
    isConnected,
    isOnCeloSepolia,
    
    // Actions
    sendTip,
    withdraw,
    withdrawAll,
    setQueryAddress,
    refetchAll,
    resetTipState,
    
    // Loading states
    isApproving: isApproving || isApproveConfirming,
    isTipping: isTipping || isTipConfirming,
    isWithdrawing: isWithdrawing || isWithdrawConfirming,
    isWithdrawingAll: isWithdrawingAll || isWithdrawAllConfirming,
    
    // Tip flow state
    tipStep,
    errorMessage,
    
    // Success states
    isApproveSuccess,
    isTipSuccess,
    isWithdrawSuccess,
    isWithdrawAllSuccess
  }
}
