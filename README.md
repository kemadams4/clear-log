# 🛡️ Decentralized Content Moderation Registry (DCMR)

**DCMR** is a **Web3-powered content moderation and trust registry** built on the **Hedera Hashgraph network**.  
It provides a **transparent, immutable, and verifiable record** of moderation decisions across online platforms — ensuring fairness, accountability, and resistance to censorship.

---

## 💡 Overview

In centralized platforms, content moderation often lacks transparency.  
DCMR introduces a **decentralized public ledger** where all moderation actions — removals, flags, disputes, and appeals — are **recorded and verifiable on-chain**.

Using **Hedera Smart Contracts**, **Token Services**, and the **Mirror Node API**, each moderation event becomes an auditable transaction, while **HashPack Wallet** enables user authentication and content rights validation.

---

## 🔹 Core Features

### 🧾 Immutable Moderation Records
- Each moderation action (flag, delete, approve) is recorded as a **Hedera transaction**.
- Data includes: content ID, action type, timestamp, and moderator wallet address.
- Verified through the **Mirror Node API** (`/api/v1/transactions`).

### 🔍 Transparent Audit Trail
- Public dashboard to track moderation actions in real time.
- Filter by platform, content type, or moderator.
- Auditors can verify on-chain logs using **Mirror Node endpoints**.

### 🪙 Reputation & Governance Tokens
- Introduce a **non-transferable reputation token (HTS token)** for verified moderators.
- Reputation scores grow with valid moderation activity.
- Governance token `$MOD` used for voting on policy or dispute outcomes.

### 🤝 Decentralized Dispute Resolution
- Users can file disputes over unfair moderation.
- Smart contract arbitrates based on on-chain vote outcomes.
- Final results permanently recorded on Hedera.

---

## 🧠 System Architecture

Frontend (React + TypeScript + TailwindCSS)
│
├── HashPack Wallet (hashconnect)
│ └── Authentication for moderators & users
│
├── Backend (Node.js + Express)
│ ├── Moderation event logging
│ ├── Smart contract trigger for votes
│ ├── Mirror Node transaction validation
│
├── Hedera Smart Contracts
│ └── Store moderation logs and resolve disputes
│
├── Hedera Token Service (HTS)
│ └── Mint $MOD governance and reputation tokens
│
└── Mirror Node API
└── Fetch verified transaction and reputation data


---

## 🪙 Token Model

| Token | Type | Purpose |
|--------|------|----------|
| `$MOD` | Fungible Token | Governance voting token for policy decisions |
| `REP` | Non-Transferable Token (Soulbound) | Moderator reputation score |
| `ACTION_ID` | NFT | Unique identifier for moderation event records |

---

## ⚙️ Hedera Integration

| Component | API / SDK | Purpose |
|------------|------------|----------|
| **Hedera REST API** | `/api/v1/tokens` | Mint NFTs & tokens for moderation events |
| **Hedera Smart Contracts** | Solidity | Define dispute and voting logic |
| **Mirror Node API** | `/api/v1/transactions` | Verify moderation history & ownership |
| **HashPack Wallet** | `hashconnect` | Authenticate moderators & users |

---

## 🔐 Authentication

- Users and moderators connect via **HashPack Wallet**.
- Wallet address serves as digital identity.
- Moderators are verified via NFT-based credentials.

---

## 🧩 Smart Contract Example

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ModerationRegistry {
    struct Action {
        string contentId;
        string actionType;
        address moderator;
        uint256 timestamp;
    }

    event ModerationRecorded(
        string contentId,
        string actionType,
        address moderator,
        uint256 timestamp
    );

    mapping(string => Action) public records;

    function recordAction(string memory contentId, string memory actionType) external {
        records[contentId] = Action(contentId, actionType, msg.sender, block.timestamp);
        emit ModerationRecorded(contentId, actionType, msg.sender, block.timestamp);
    }
}

🖥️ App Pages
Page	Description
/	Landing page with explanation of decentralized moderation
/auth	HashPack Wallet connect for moderators and users
/dashboard	View moderation actions (on-chain)
/dispute	Submit and resolve moderation disputes
/governance	Vote on policies using $MOD tokens
/transactions	View verified transactions via Mirror Node
🎨 Design & UI Theme
Element	Style
Theme	Clean professional layout with aqua and neutral tones
Primary Color	#6C63FF (violet-blue)
Accent	#00C9A7
Typography	Inter / Poppins
UI Style	Web3 Dashboard + Data Visualization (charts & logs)
Animations	Framer Motion fade-ins and modal transitions
⚙️ Tech Stack
Layer	Technology
Frontend	React, TypeScript, TailwindCSS
Backend	Node.js, Express
Blockchain	Hedera Hashgraph
Wallet	HashPack
APIs	Hedera REST API, Mirror Node API
Smart Contracts	Solidity on Hedera
Storage	IPFS (for content hashes and metadata)
🧱 Folder Structure
dcmr/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx
│   │   ├── ActionCard.tsx
│   │   ├── Governance.tsx
│   │   └── Navbar.tsx
│   ├── pages/
│   │   ├── index.tsx
│   │   ├── dashboard.tsx
│   │   ├── dispute.tsx
│   │   └── governance.tsx
│   ├── contracts/
│   │   └── ModerationRegistry.sol
│   ├── services/
│   │   ├── hederaAPI.ts
│   │   ├── mirrorNode.ts
│   │   └── tokenService.ts
│   ├── hooks/
│   │   └── useHashpack.ts
│   └── utils/
├── package.json
├── .env
└── README.md
