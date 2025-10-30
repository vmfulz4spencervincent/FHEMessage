# FHEMessage

A decentralized messaging platform built on EVM-compatible chains. It showcases privacy-preserving communication using FHE concepts (simplified here as encrypted placeholders) and direct MetaMask integration.

- Contracts: Hardhat (Solidity 0.8.24), OpenZeppelin 5
- Frontend: React + Vite + TypeScript + Ant Design
- Wallet: MetaMask via ethers v6
- Storage: On-chain only (no DB)

## Workspaces
- `contracts/` — Solidity contracts and deploy scripts
- `frontend/` — Web app

## Quick Start
```
# from project root
npm run install:all

# compile contracts
npm run compile

# run frontend (dev)
cd frontend
npm run dev
```

## Deploy
See `DEPLOYMENT.md` for contract/Pages instructions.

