export const CELO_SEPOLIA_CHAIN_ID = Number(import.meta.env.VITE_CELO_SEPOLIA_CHAIN_ID) || 44787

export const TIP_JAR_ADDRESS = (import.meta.env.VITE_TIP_JAR_ADDRESS as `0x${string}`) || '0x0000000000000000000000000000000000000000'

// cUSD token address on Celo Sepolia testnet
export const CUSD_ADDRESS = (import.meta.env.VITE_CUSD_ADDRESS as `0x${string}`) || '0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1'

export const CUSD_DECIMALS = 18

// Reown AppKit Project ID - Get yours at https://cloud.reown.com
export const REOWN_PROJECT_ID = import.meta.env.VITE_REOWN_PROJECT_ID || 'YOUR_PROJECT_ID'
