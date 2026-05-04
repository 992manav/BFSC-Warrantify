# Warrantify

Warrantify is a cutting-edge, decentralised warranty-management system. It bridges the gap between physical retail products and blockchain technology by issuing an **ERC-721 Non-Fungible Token (NFT)** for every product sold. This NFT acts as an immutable, digitally verifiable warranty card that cannot be forged, seamlessly transferring ownership alongside the physical item.

*(Note: This repository relies entirely on code-based architecture and sequence diagrams rather than static images for documentation.)*

---

## 🎥 Demo Video

Watch the full project walkthrough and live demonstration:

[![Watch Demo on Loom](https://img.shields.io/badge/Watch%20Demo-Loom-625DF5?style=for-the-badge&logo=loom&logoColor=white)](https://www.loom.com/share/06756f2267c1458a8182a2b46f603392)

> 🔗 [https://www.loom.com/share/06756f2267c1458a8182a2b46f603392](https://www.loom.com/share/06756f2267c1458a8182a2b46f603392)

---
![alt text](<Screenshot (1132).png>)

![alt text](<Screenshot (1134).png>)

![alt text](<Screenshot (1137).png>)

![alt text](<Screenshot (1140).png>)

![alt text](archi.png)
## 🏗 System Architecture Diagram

Warrantify utilizes a modern Web3 architecture, splitting responsibilities between a traditional Web2 backend (for metadata and user experience) and a Web3 smart contract (for immutable state and logic).

```mermaid
graph TD
    subgraph Client-Side
        UI[React.js Frontend]
        Moralis[Moralis / Ethers.js]
    end

    subgraph Server-Side Web2
        API[Express.js Backend API]
        DB[(MongoDB)]
    end

    subgraph Blockchain Web3
        Node{Hardhat Local Node / Polygon}
        SC[WarrantyCardNFT.sol]
    end

    UI -->|REST API Requests| API
    API -->|Mongoose Queries| DB
    UI -->|Web3 RPC Calls| Moralis
    Moralis -->|Transaction / Call| Node
    Node -->|EVM Execution| SC
```

---

## 🌟 Key Features

*   **Immutable Warranty Records:** Product warranties are permanently recorded on the blockchain, eliminating the risk of lost or forged paper warranty cards.
*   **Decaying NFTs:** The smart contract automatically tracks the warranty's lifecycle. Once the warranty duration expires based on the blockchain timestamp, the NFT functions act as a "decayed" asset, preventing fraudulent claims.
*   **Seamless Resale & Transfer:** When a customer resells a physical product, they can transfer the NFT to the new owner. The warranty terms and remaining duration natively carry over.
*   **Retailer Exclusivity:** Only authorized retailers (the contract creators) have the cryptographic authority to mint warranties and define their durations, ensuring the ecosystem's integrity.

---

## 🔄 User Workflows & Sequence

The lifecycle of a warranty involves both off-chain metadata storage and on-chain state execution.

```mermaid
sequenceDiagram
    participant Retailer
    participant Frontend
    participant Backend
    participant Blockchain
    participant Customer

    %% Product Creation
    Retailer->>Frontend: Creates Product Listing
    Frontend->>Backend: POST /api/products
    Backend-->>Frontend: 200 OK (Product Saved)
    
    %% Warranty Creation
    Retailer->>Frontend: Initiates Warranty Mint
    Frontend->>Blockchain: safeMint(Retailer_Address)
    Blockchain-->>Frontend: Token ID Created
    
    Retailer->>Frontend: Sets Warranty Duration (e.g., 1 Year)
    Frontend->>Blockchain: setDurationForTokenId(TokenID, 31536000)
    
    %% Dispatch and Activation
    Retailer->>Customer: Ships Physical Product
    Retailer->>Frontend: Triggers NFT Transfer & Activation
    Frontend->>Blockchain: changeWarrantyPeriod(true, TokenID)
    Blockchain-->>Frontend: Warranty Activated (startTime recorded)
    Frontend->>Blockchain: safeTransferFrom(Retailer, Customer, TokenID)
    
    %% Customer Verification
    Customer->>Frontend: Verifies Warranty
    Frontend->>Blockchain: isWarrantyActive(TokenID)
    Blockchain-->>Customer: Returns Active/Expired Status
```

---

## ⛓ Blockchain Mechanics: Technical Deep Dive

The heart of the application is the `WarrantyCardNFT.sol` contract. 

### NFT Lifecycle State Machine

The smart contract rigidly enforces the state of the warranty token, preventing it from moving backward or skipping steps.

```mermaid
stateDiagram-v2
    [*] --> MINTED: Retailer calls safeMint()
    MINTED --> DURATION_SET: Retailer calls setDurationForTokenId()
    DURATION_SET --> ACTIVATED: Owner calls changeWarrantyPeriod()
    
    ACTIVATED --> EXPIRED: Time passes (block.timestamp >= endTime)
    ACTIVATED --> REDEEMED: Owner calls redeemWarranty()
    
    EXPIRED --> [*]: Warranty Invalid
    REDEEMED --> [*]: Warranty Consumed
```

### Core State Variables & EVM Storage
*   `i_nftCreator`: An immutable address pointing to the retailer who deployed the contract.
*   `tokenIdToNFTInfo`: A mapping that stores a custom struct (`nftInfo`) for every token. This struct holds the `duration`, `startTime`, `endTime`, and a `redeemed` boolean flag. This is highly optimized for gas efficiency.

### Security-First Modifiers
The contract relies on strict, custom-built modifiers to enforce business logic:
*   `onlyByCreator`: Ensures that critical setup functions can only be executed by the authorized retailer.
*   `onlyByOwner`: Ensures that only the cryptographic owner of the specific NFT can trigger lifecycle events.
*   `checkForEndOfWarranty`: A temporal gate utilizing `block.timestamp`. It constantly evaluates if the current time has surpassed the warranty's `endTime`. If so, it reverts any state-changing transactions.

---

## 🚀 Local Setup & Installation Guide

### Prerequisites
*   Node.js (v16+ recommended)
*   MongoDB (Local instance or Atlas URI)
*   A Web3 Wallet extension (like MetaMask) configured for `localhost:8545`.

### Step 1: Deploy the Smart Contract (Hardhat)
```bash
cd backend_contracts
npm install

# Terminal 1: Start the local blockchain node
npx hardhat node
```
Open a new terminal:
```bash
cd backend_contracts
# Terminal 2: Compile and deploy the contract
npx hardhat run scripts/deploy.js --network localhost
```
*Note: Copy the deployed contract address output in the terminal to update your React frontend.*

### Step 2: Start the Backend Server
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/warrantify
JWT_SECRET=your_super_secret_jwt_key
```
Start the backend:
```bash
npm start
```

### Step 3: Start the Frontend Client
```bash
cd client
npm install
```
Start the React app:
```bash
npm start
```
The application should now be accessible at `http://localhost:3000`.

---

## ✨ Contributors

- **Manav-23ucs639**
- **Gagan-23ucs576**
- **Shivam-23ucs705**
