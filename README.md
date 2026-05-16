# Project Title
Professional Web3 dApp Portfolio

Short description
A polished frontend dApp showcasing Web3 integrations, secure Solidity patterns, and production-ready UX for wallet interactions and transactions.

---

## Badges
- Build: [![Build Status](https://img.shields.io/badge/build-passing-brightgreen)]
- Tests: [![Tests](https://img.shields.io/badge/tests-—-blue)]
- License: MIT

---

**Tech Stack**
- Frontend: Next.js, React, TypeScript
- Styling: Tailwind CSS
- Wallet + UX: Wagmi, Viem, RainbowKit (optional)
- Smart Contracts: Solidity (OpenZeppelin)
- Tooling: Hardhat / Foundry, Ethers/Viem, OpenZeppelin Contracts
- Indexing: The Graph (optional)
- Providers: Alchemy / Infura / QuickNode

---

**Contract (Testnet)**
- Network: Sepolia / Goerli / Mumbai (pick one)
- Contract Address (Testnet): `0xREPLACE_WITH_YOUR_CONTRACT_ADDRESS`

---

**Key Features**
- Connect wallet (MetaMask, WalletConnect)
- Chain switch handling (with `wallet_addEthereumChain` fallback)
- Minting / Transactions with optimistic UI and tx status modal
- On-chain data sync with WebSocket subscriptions + indexing fallback
- Admin controls (owner-only) with secure patterns

---

**Architecture & Integration Notes**
- Wagmi handles connector lifecycle and React hooks (`useAccount`, `useConnect`, `useSwitchNetwork`, `useContractWrite`).
- Viem provides the low-level RPC client for reads/writes, `formatUnits`, and advanced utilities. Use Wagmi for UX and Viem for deterministic RPC operations.
- For transaction lifecycle: use `usePrepareContractWrite` + `useContractWrite`, then `useWaitForTransaction` to monitor mempool → confirmed states; show `txHash` immediately with explorer link and update UI after confirmation.

---

**Security & Code Review Checklist (Smart Contracts)**
- Use `pragma solidity ^0.8.x` to avoid classic integer overflow issues. Prefer OpenZeppelin utilities and `SafeCast` when downcasting.
- Use `immutable`/`constant` for gas savings and `calldata` for external array parameters.
- Prefer custom `error` types over string `require` messages to save gas.
- Enforce `checks-effects-interactions` and use `ReentrancyGuard` for functions making external calls.
- Run static analysis: Slither, MythX; fuzzing and property tests (Foundry) recommended.

---

**On-chain Data Sync — Quick Best Practices**
- Use WebSocket subscriptions for near real-time events; fallback to indexers (The Graph) for complex historical queries.
- Implement multi-provider reads (parallel calls to Alchemy/Infura/public) and prefer freshest blockNumber result.
- Display last-updated block or timestamp in UI and mark data as `pending` when related tx is unconfirmed.
- Format BigInt values with `formatUnits` (Viem/Ethers) and present short/expanded formats. Avoid casting BigInt to JS Number.

---

**Local Setup**
1. Copy environment variables
```bash
cp .env.example .env.local
```

2. Required environment variables (example `.env.local`):
```
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_key
NEXT_PUBLIC_NETWORK=sepolia
NEXT_PUBLIC_CONTRACT_ADDRESS=0xREPLACE_WITH_YOUR_CONTRACT_ADDRESS
WALLETCONNECT_PROJECT_ID=your_project_id
# For local contract deployment (do NOT commit)
PRIVATE_KEY=0xYOUR_PRIVATE_KEY
```

3. Install & run
```bash
npm install
npm run dev
# build & start
npm run build
npm run start
```

4. Tests & Contracts (example with Hardhat)
```bash
# compile & test
npx hardhat compile
npx hardhat test
# deploy to sepolia example
npx hardhat run scripts/deploy.ts --network sepolia
```

---

**Developer Notes**
- Do not commit `.env.local` or any private keys.
- Use `formatUnits` (Viem/Ethers) to convert wei to human-readable strings. For precise decimal formatting, use a big-number decimal library (Big.js or decimal.js).
- Show `txHash` and explorer link immediately after sending a transaction; wait for confirmations before showing final success.

---

**Interview Prep — Sample Questions (Intermediate)**
1. How do you design chain-switching UX to avoid blocking users? (Answer: use Wagmi's `useSwitchNetwork`, `wallet_addEthereumChain`, informative modals, and disable incompatible features.)
2. How to avoid nonce collisions when users send multiple transactions quickly? (Answer: queue UI submissions until txHash returned, provide replace-by-fee option, rely on wallet management for nonce.)
3. Strategies to mitigate stale RPC data? (Answer: use websocket subscriptions, multi-provider reads, indexers, show blockNumber.)
4. How to present BigInt token amounts safely in UI? (Answer: `formatUnits` → string → localized formatting; use precise decimal libraries for rounding.)
5. How to protect frontend-wallet interactions from phishing/malicious payloads? (Answer: minimize raw signing, humanize tx details before sign, ENS checks, educate users.)

---

**Contributing**
- Fork the repo, create a branch, run tests, open a PR to `dev`. Include tests for new behavior.

**License**
- MIT

**Contact**
- Replace with your email or professional contact (e.g., your GitHub profile link).
