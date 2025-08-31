# 🌎 Remesas LATAM – Aleph Hackathon '25

> **Fast, low-cost remittances for Latin America.**  
> Built during [Aleph Hackathon 2025](https://dorahacks.io/hackathon/aleph-hackathon/).

---

## 🚀 About the Project

Sending money across borders in Latin America is slow and expensive.  
Today, remittances to LATAM cost **7–10% in fees** and often take **days to arrive**.

**Remesas LATAM** is an open-source MVP that enables **instant, low-cost remittances** using stablecoins on EVM-compatible blockchains.

With just one click:

- The sender approves and transfers stablecoins (`mUSD`) to the recipient.
- The transaction is confirmed in seconds and logged on-chain.
- A transparent event (`RemittanceSent`) records sender, recipient, country pair, and a note.

---

## ✨ Features

- **P2P Transfers** – Send stablecoins directly to any wallet.
- **Mock Stablecoin (mUSD)** – ERC-20 demo token for hackathon testing.
- **Remittance Events** – On-chain logs for transparency and audits.
- **Frontend DApp** – Simple React + wagmi/viem app with:
  - Wallet connection (MetaMask)
  - Remittance form (amount, country pair, note)
  - Transaction history (reads on-chain events)
- **Open-Source & Modular** – Easy to extend with real stablecoins, on/off-ramps, or compliance modules.

---

## 🛠 Tech Stack

- **Smart Contracts**: Solidity, Foundry
- **Frontend**: React, Vite, TypeScript
- **Web3 Libraries**: wagmi v2, viem
- **Dev Tools**: forge-std, @tanstack/react-query

---

## 📜 Smart Contracts

- [`MockUSD.sol`](contracts/src/MockUSD.sol) – Minimal ERC-20 stablecoin (6 decimals) with open mint (for demo).
- [`Remittance.sol`](contracts/src/Remittance.sol) – Main contract with `sendDirect()` to transfer stablecoins and emit events.

**Event:**

```solidity
event RemittanceSent(
  address indexed sender,
  address indexed recipient,
  address indexed token,
  uint256 amount,
  string countryPair,
  string note
);
```

🔧 Deployment

1. Install Foundry
   curl -L https://foundry.paradigm.xyz | bash
   source ~/.zshenv
   foundryup

2. Compile Contracts
   cd contracts
   forge build

3. Deploy (example: Polygon Amoy testnet)

Set up .env:

PRIVATE_KEY=0xYOUR_PRIVATE_KEY # testnet wallet only
RPC_URL=https://rpc-amoy.polygon.technology

Run deploy script:

forge script script/Deploy.s.sol:Deploy --rpc-url $RPC_URL --broadcast

Copy the addresses from the output:

MOCK_USD = 0x...

REMITTANCE = 0x...

💻 Frontend

1. Install
   cd frontend
   npm install

2. Configure

Update frontend/src/lib/constants.ts with your deployed contract addresses.

export const REMITTANCE_ADDRESS = "0xYourRemittanceAddress";
export const MOCK_USD_ADDRESS = "0xYourMockUSDAddress";

3. Run
   npm run dev

Open http://localhost:5173
.

🎥 Demo Flow

Connect wallet (MetaMask).

Ensure you have mUSD (minted during deploy).

Enter recipient address, amount, country pair, and note.

Click Send Remittance → approve + transfer.

Check History Table for the new transaction.

🌍 Vision & Next Steps

Integrate real stablecoins (USDT/DAI)

Add on/off-ramps for local fiat in LATAM

Implement notifications (WhatsApp / Telegram)

Support multi-chain deployments (Metis, Polygon, etc.)

Explore AI-powered fraud detection for transactions

📄 License

MIT – Open-source for the community.

🤝 Built for Aleph Hackathon '25

Track(s):

🏦 DeFi

👩‍👩‍👧‍👦 Consumer Apps & Real-World Assets

🌱 Public Good
