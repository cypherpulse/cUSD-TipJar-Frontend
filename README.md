# Celo Tip Jar Frontend

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Celo](https://img.shields.io/badge/Celo-Blockchain-green.svg)](https://celo.org/)
[![Web3](https://img.shields.io/badge/Web3-dApp-blue.svg)](https://web3.org/)

A decentralized application (dApp) built on the Celo blockchain for sending and managing cryptocurrency tips. Creators can receive tips in cUSD stablecoin or native CELO tokens, while tippers enjoy fast, low cost transactions on Celo's carbon negative blockchain. The platform provides transparent tip tracking and owner management tools for content creators and service providers.

## How It Works on Celo Blockchain

The Celo Tip Jar operates as a smart contract-based tipping system on the Celo network:

### **Core Mechanism**
1. **Smart Contract Deployment**: A TipJar contract is deployed on Celo mainnet or testnet
2. **Token Support**: Accepts both cUSD (stablecoin pegged to USD) and CELO (native token)
3. **Gas Efficiency**: Leverages Celo's low transaction fees for micro-tipping
4. **Proof-of-Stake**: Benefits from Celo's fast finality and environmental sustainability

### **User Flow**
```
Tipper → Connect Wallet → Select Token → Enter Amount → Sign Transaction → Tip Recorded on Blockchain
```

### **Owner Benefits**
- **Transparent Tracking**: All tips recorded immutably on-chain
- **Multi-Token Support**: Accept both stable and volatile cryptocurrencies
- **Low Fees**: Celo's efficient consensus reduces transaction costs
- **Global Accessibility**: Anyone with a Celo-compatible wallet can tip

### **Celo Advantages for Tipping**
- **Stablecoin Integration**: cUSD provides price stability for consistent tipping value
- **Mobile-First**: Celo's design supports mobile wallet users worldwide
- **Carbon Negative**: Environmentally friendly blockchain operations
- **Fast Transactions**: Sub-second block times for instant tip confirmations

## Table of Contents

- [Features](#features)
- [Architecture Overview](#architecture-overview)
- [System Control Flow](#system-control-flow)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Development](#development)
- [Deployment](#deployment)
- [Smart Contracts](#smart-contracts)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)

## Features

### **Celo Blockchain Integration**
- **🌱 Carbon-Negative Tipping**: Environmentally friendly transactions on Celo's PoS blockchain
- **💰 Dual Token Support**: Accept tips in cUSD (stablecoin) or CELO (native token)
- **⚡ Fast & Cheap Transactions**: Sub-second confirmations with minimal gas fees
- **📱 Mobile-Optimized**: Works seamlessly with Celo mobile wallets worldwide

### **Smart Contract Functionality**
- **🔐 Secure Wallet Integration**: Connect MetaMask, Valora, or any Web3 wallet
- **📊 Transparent Tip Tracking**: All transactions recorded immutably on-chain
- **👑 Owner Management**: Contract owner can withdraw funds and manage settings
- **🔍 Real-time Analytics**: View tip history, totals, and sender information

### **User Experience**
- **🎨 Intuitive Interface**: Clean, responsive design for all devices
- **🔒 Type-Safe Operations**: Full TypeScript implementation prevents errors
- **⚡ High Performance**: Optimized frontend for fast loading and interactions
- **🌐 Decentralized**: No central authority - fully controlled by smart contracts

## Architecture Overview

The Celo Tip Jar follows a decentralized architecture where the frontend serves as a user interface to interact with smart contracts deployed on the Celo blockchain.

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend dApp │    │  Web3 Integration│    │ Celo Blockchain  │
│                 │    │                 │    │                 │
│ • React UI      │◄──►│ • Wagmi Client   │◄──►│ • TipJar Contract │
│ • Wallet Connect│    │ • Wallet Providers│    │ • cUSD/CELO Tokens│
│ • State Mgmt    │    │ • RPC Connection  │    │ • Validator Network│
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   Transaction   │
                    │     Flow        │
                    │                 │
                    │ • User Signs Tx │
                    │ • Submit to Celo│
                    │ • Confirm Blocks│
                    └─────────────────┘
```

### Key Architectural Components

- **Frontend dApp**: User interface built with React for wallet connection and tip interactions
- **Web3 Integration**: Wagmi library handles blockchain connections and contract interactions
- **Celo Network**: Carbon-negative blockchain providing fast, low-cost transactions
- **Smart Contracts**: Deployed on Celo mainnet for secure, transparent tip management
- **Token Integration**: Native support for cUSD stablecoin and CELO token transfers
- **State Management**: React hooks and context for local state
- **Blockchain Integration**: Wagmi for Ethereum-compatible blockchain interactions
- **Build Tool**: Vite for fast development and optimized production builds

## System Control Flow

### User Journey: Sending a Tip on Celo

```mermaid
graph TD
    A[User visits dApp] --> B[Connect Celo Wallet]
    B --> C{Wallet Connected?}
    C -->|No| D[Install Valora/MetaMask]
    D --> B
    C -->|Yes| E[Select Token: cUSD/CELO]
    E --> F[Enter tip amount]
    F --> G[Review gas fee on Celo]
    G --> H[Sign transaction in wallet]
    H --> I{Transaction mined on Celo?}
    I -->|Pending| J[Wait for confirmation]
    I -->|Success| K[Tip recorded on-chain]
    I -->|Failed| L[Show error, retry possible]
    K --> M[Update tip statistics]
    M --> N[Show success notification]
```

### Owner Control Flow on Celo

```mermaid
graph TD
    A[Owner connects wallet] --> B{Is contract owner?}
    B -->|No| C[Access denied]
    B -->|Yes| D[Access owner dashboard]
    D --> E[View on-chain statistics]
    E --> F[Check collected tips]
    F --> G[Initiate withdrawal]
    G --> H[Select withdrawal amount]
    H --> I[Sign withdrawal transaction]
    I --> J{Transaction confirmed?}
    J -->|Yes| K[Funds transferred to owner]
    J -->|No| L[Transaction failed]
    K --> M[Update dashboard]
```

### Celo Blockchain Transaction Flow

1. **Wallet Connection**: User connects Celo-compatible wallet (Valora, MetaMask, etc.)
2. **Token Selection**: Choose between cUSD (stable) or CELO (volatile) tokens
3. **Gas Estimation**: Frontend calculates Celo gas fees for the transaction
4. **Transaction Signing**: User signs the tip transaction in their wallet
5. **Network Submission**: Transaction submitted to Celo network via RPC
6. **Block Confirmation**: Wait for transaction inclusion in Celo block
7. **Contract Execution**: TipJar smart contract executes the tip logic
8. **State Update**: Contract state updated with new tip record
9. **UI Refresh**: Frontend updates to show new tip statistics

### Data Flow Architecture

1. **User Interaction** → React Components
2. **State Updates** → Custom Hooks & Context
3. **Blockchain Calls** → Wagmi Client → Celo Network
4. **Data Persistence** → Smart Contract Storage
5. **UI Updates** → React Re-renders

## Technologies Used

### **Celo Blockchain Ecosystem**
- **Celo Network**: Carbon-negative, mobile-first blockchain platform
- **cUSD Stablecoin**: USD-pegged stablecoin for stable tipping value
- **CELO Token**: Native token for gas fees and potential tipping
- **Celo Wallets**: Valora, MetaMask, and other Web3 wallet support

### **Web3 Integration**
- **Wagmi**: React hooks for seamless blockchain interactions
- **Web3Modal**: Multi-wallet connection interface
- **Ethers.js/viem**: Ethereum-compatible transaction handling

### **Frontend Framework**
- **React 19.2.3**: Modern React with concurrent features
- **TypeScript 5.8.3**: Type-safe JavaScript development
- **Vite 5.4.19**: Fast build tool and development server

### **UI & Styling**
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **shadcn/ui**: Accessible React components
- **Lucide Icons**: Consistent icon library

### **Development Tools**
- **ESLint**: Code quality and consistency
- **PostCSS**: CSS processing and optimization

## Prerequisites

### **System Requirements**
- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 8.0.0 or higher

### **Celo Blockchain Requirements**
- **Celo-Compatible Wallet**: Valora (recommended), MetaMask, or any Web3 wallet
- **Celo Account**: Wallet address on Celo network
- **Testnet/Mainnet Funds**: cUSD or CELO tokens for gas fees and tipping
- **Network Connection**: Access to Celo RPC endpoints (Alfajores testnet or Mainnet)

### **For Development**
- **Smart Contract Address**: Deployed TipJar contract address
- **Contract ABI**: Smart contract interface definition
- **Environment Variables**: RPC URLs and contract addresses

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/celo-tip-jar-frontend.git
cd celo-tip-jar-frontend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including React 19.2.3 and other packages.

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```env
VITE_CELO_RPC_URL=https://forno.celo.org
VITE_TIP_JAR_CONTRACT_ADDRESS=your_contract_address_here
```

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:8080`.

## Usage

### For Users

1. **Connect Wallet**: Click "Connect Wallet" and select your preferred Web3 wallet
2. **Send Tips**: Choose token type (cUSD/CELO), enter amount, and confirm transaction
3. **View Statistics**: Browse tip history and total amounts received

### For Owners

1. **Access Owner Panel**: Connect with the owner wallet address
2. **Manage Settings**: Configure tip jar parameters
3. **Withdraw Funds**: Transfer collected tips to owner wallet

## Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Type checking
npm run type-check
```

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── ConnectWalletButton.tsx
│   ├── TipForm.tsx
│   └── ...
├── hooks/              # Custom React hooks
│   ├── useCeloNetwork.ts
│   ├── useTipJar.ts
│   └── ...
├── pages/              # Page components
├── lib/                # Utilities and constants
├── config/             # Configuration files
└── abi/                # Smart contract ABIs
```

### Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Configured with React and TypeScript rules
- **Prettier**: Code formatting (via ESLint)
- **Husky**: Pre-commit hooks for quality checks

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Deploy Options

- **Vercel**: Connect GitHub repo for automatic deployments
- **Netlify**: Drag-and-drop `dist/` folder or connect repo
- **GitHub Pages**: Use GitHub Actions for deployment
- **IPFS**: For decentralized hosting

### Environment Variables for Production

```env
VITE_CELO_RPC_URL=https://forno.celo.org
VITE_TIP_JAR_CONTRACT_ADDRESS=0x...
VITE_APP_ENV=production
```

## Smart Contracts on Celo

The Celo Tip Jar operates through smart contracts deployed on the Celo blockchain, ensuring transparent, trustless tipping operations.

### **TipJar Smart Contract**
- **Network**: Deployed on Celo Mainnet and Alfajores testnet
- **Functionality**:
  - Accept tips in cUSD or CELO tokens
  - Record all transactions immutably on-chain
  - Owner-controlled withdrawal mechanism
  - Event logging for tip tracking
- **Security**: Audited contract with access controls

### **Token Contracts**
- **cUSD Contract**: Celo's USD-pegged stablecoin for stable-value tipping
- **CELO Contract**: Native Celo token for gas and potential tipping
- **ERC20 Compatible**: Standard token interface for seamless integration

### **Contract Architecture**
```
Celo Network
├── TipJar Contract (Main)
│   ├── tip() function
│   ├── withdraw() function (owner only)
│   ├── getTotalTips() view
│   └── TipReceived events
├── cUSD Token Contract
└── CELO Token Contract
```

### **Contract Interaction**
- **Read Operations**: View tip statistics without gas fees
- **Write Operations**: Tipping and withdrawals require Celo gas payment
- **Events**: All tips emit `TipReceived` events for tracking
- **Owner Privileges**: Contract owner can withdraw accumulated tips

Contract ABIs are located in `src/abi/` and are used by the frontend to interact with the deployed contracts.

## Contributing

We welcome contributions! Please follow these guidelines:

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes with proper TypeScript types
4. Add tests if applicable
5. Run linting: `npm run lint`
6. Commit with conventional commits
7. Push and create a Pull Request

### Code Standards

- Use TypeScript for all new code
- Follow React best practices and hooks patterns
- Use functional components with hooks
- Maintain consistent naming conventions
- Add JSDoc comments for complex functions

### Pull Request Process

1. Update documentation for any new features
2. Ensure all tests pass
3. Get approval from maintainers
4. Squash commits before merge

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- **Issues**: [GitHub Issues](https://github.com/your-org/celo-tip-jar-frontend/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/celo-tip-jar-frontend/discussions)
- **Discord**: Join our community Discord for support
- **Documentation**: [Full Documentation](https://docs.your-project.com)

---

Built with ❤️ for the Celo ecosystem
