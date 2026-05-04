# Warrantify: Complete Run & Test Guide

This guide will walk you through exactly how to start all the servers for the Warrantify project and how to test the entire blockchain warranty flow end-to-end using the React website and MetaMask.

---

## Part 1: Starting the Project Infrastructure

You will need **4 separate terminal windows** open to run this full stack application.

### Terminal 1: Database (MongoDB)
Ensure you have MongoDB running locally on your machine on port `27017`. If it runs as a background service on your PC, you can skip this.

### Terminal 2: The Local Blockchain
This terminal will run your local Ethereum network and deploy the smart contracts.
```bash
cd backend_contracts
npx hardhat node
```
*(Keep this terminal open and running forever. You will see transactions pop up here when you use the website).*

### Terminal 3: The Express Backend
```bash
cd server
npm start
```

### Terminal 4: The React Frontend
```bash
cd client
npm start
```
*The website should automatically open in your browser at `http://localhost:3000`.*

---

## Part 2: Setting up MetaMask for Local Testing

### Step 1: Connect MetaMask to Localhost
1. Open the **MetaMask extension** in your browser.
2. Click the network dropdown at the very top.
3. Select **Localhost 8545**.
   *(If it's missing: Add Network -> Add a network manually -> Network Name: `Localhost`, RPC URL: `http://127.0.0.1:8545`, Chain ID: `31337`, Currency Symbol: `ETH`)*

### Step 2: Import the "Seller/Brand" Account (Account 0)
1. In MetaMask, click your Account icon (top right) -> **Add account or hardware wallet** -> **Import Account**.
2. Paste this private key:
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```
3. You should see an account with ~10,000 ETH. **Rename it to "Seller"**. Its address starts with `0xf39Fd...`

### Step 3: Import the "Customer/Buyer" Account (Account 1)
1. Again: Add account -> Import Account.
2. Paste this private key:
   ```
   0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
   ```
3. **Rename it to "Customer"**. Its address: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`

---

## Part 3: Testing the Full Website Flow (Step by Step)

The app has **two user types**: a **Seller** (who creates products and mints warranty NFTs) and a **User/Customer** (who buys products and receives warranty NFTs). Both need to register via the website's backend (MongoDB), and then the blockchain part happens on the Product page.

---

### PHASE 1: Register a Seller Account on the Website

1. Open browser: **http://localhost:3000**
2. In the top Navbar, click **"Signup"**.
3. On the Signup page, fill in these details:
   - **Name**: `TestSeller`
   - **Email**: `seller@test.com`
   - **Password**: `123456`
   - **Confirm Password**: `123456`
4. Click the **"Create Seller"** button (NOT "Create User").
5. You will be redirected to the Login page.

---

### PHASE 2: Register a Customer/User Account

1. On the Login page, click **"Create an Account"** at the bottom to go back to Signup.
2. Fill in these details:
   - **Name**: `TestCustomer`
   - **Email**: `customer@test.com`
   - **Password**: `123456`
   - **Confirm Password**: `123456`
3. Click the **"Create User"** button (NOT "Create Seller").
4. You will be redirected to the Login page.

---

### PHASE 3: Seller Creates a Product with Warranty

1. On the Login page:
   - **Email**: `seller@test.com`
   - **Password**: `123456`
   - Click **"Seller Log In"** (NOT "User Log In").
2. After logging in, you'll see the homepage. Click the **Profile icon** (person icon at the top right of the Navbar). This will take you to the **Retailer Dashboard** at `/retailer/dashboard`.
3. On the left sidebar of the dashboard, click **"Create Product"**.
4. Fill out the form:
   - **Product Name**: `iPhone 15`
   - **Brand**: `Apple`
   - **Category**: `Electronics`
   - **Price**: `79999`
   - **Enable Warranty**: ✅ Check the checkbox!
   - **Warranty Period (In Years)**: `1`  (enter the number of years)
   - **Image**: Upload any image from your PC.
   - **Description**: `Brand new iPhone 15 with 1 year warranty`
5. Click the **"Create"** button.
6. The product is now saved to MongoDB. Click **"My Items"** on the left sidebar to see it listed.

---

### PHASE 4: Customer Buys the Product

1. **Logout** from the Seller account (click Logout in the Navbar).
2. **Login as Customer**:
   - **Email**: `customer@test.com`
   - **Password**: `123456`
   - Click **"User Log In"**.
3. Go to the **"Explore"** page from the Navbar.
4. Find the product you just created (iPhone 15) and click on it. This will take you to the Product detail page (`/product/:productId`).
5. **Important: Connect MetaMask first!** On the product page, you'll see a **"Connect Wallet"** button. Click it. MetaMask will pop up — make sure you are on the **"Customer" account (Account 1)** and click "Connect".
6. Now click the **"BUY"** button to place the order.
7. A notification will pop up saying "Ordered Successfully".

---

### PHASE 5: Seller Mints the Warranty NFT (Blockchain Part!)

This is where the blockchain magic happens. The Seller must now mint an NFT warranty card for this specific product.

1. **Logout** from Customer account.
2. **Login as Seller** again (`seller@test.com` / `123456` / click "Seller Log In").
3. Click the **Profile icon** -> go to **Retailer Dashboard**.
4. Click **"My Items"** on the left sidebar.
5. Click on the product that was ordered (iPhone 15). You will land on the Product detail page.
6. **Connect MetaMask:** Click the **"Connect Wallet"** button. **Make sure MetaMask is on the "Seller" account (Account 0, `0xf39Fd...`)**. This is critical because only the deployer wallet can mint.
7. Now you will see new blockchain buttons appear. Follow this exact order:

   **Step A:** Click **"Create Warranty Card NFT"**
   - MetaMask pops up -> Click **Confirm**.
   - This calls `safeMint()` on the smart contract and mints an NFT with Token ID `0`.
   - Wait for the "Transaction Successful!" notification.

   **Step B:** Click **"Add Duration"**
   - MetaMask pops up -> Click **Confirm**.
   - This calls `setDurationForTokenId()` and attaches the warranty time period to that token.

   **Step C:** Click **"Start Warranty"**
   - MetaMask pops up -> Click **Confirm**.
   - This calls `changeWarrantyPeriod()` and starts the countdown timer on the blockchain.

   **Step D:** Click **"Transfer Warranty Card NFT"**
   - MetaMask pops up -> Click **Confirm**.
   - This calls `safeTransferFrom()` and sends the NFT from the Seller's wallet to the Customer's wallet.

   **Step E:** Click **"DISPATCH"**
   - This marks the product as dispatched in the backend database.

---

### PHASE 6: Customer Verifies Their Warranty (The Proof!)

1. **Logout** from Seller account.
2. **Login as Customer** (`customer@test.com` / `123456` / click "User Log In").
3. In the top Navbar, click **"Verify Warranty"**. This takes you to `/verifynft`.
4. **Connect MetaMask** on this page (make sure you're on the **"Customer" Account 1**).
5. In the Token ID field, type **`0`** (since this is the first NFT minted).
6. Click **"Verify"** or the relevant button.
7. 🎉 **The blockchain will confirm that the Customer owns this token and the warranty is still active!** You'll see the owner address match, proving genuine ownership!

---

### PHASE 7: Test Warranty Expiry (Optional Fun Test)

If you want to test expiration, when creating the product in Phase 3, set the **Warranty Period** to a very small number or use our automated test script which we already ran successfully:

```bash
cd backend_contracts
npx hardhat run scripts/test-flow.js --network localhost
```

This script already proved the full lifecycle works perfectly:
```
✅ Minted Token ID: 0
✅ Duration set.
✅ Token 0 Owner: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
🎉 Ownership Verified!
✅ Warranty Duration: 365 days
✅ Start Time: 3/5/2026, 10:39:39 pm
✅ End Time:   3/5/2027, 10:39:39 pm
```

---

## Quick Reference: All URLs

| Page | URL | Who Uses It |
|------|-----|-------------|
| Home | `http://localhost:3000/` | Everyone |
| Signup | `http://localhost:3000/signup` | New Users/Sellers |
| Login | `http://localhost:3000/login` | Everyone |
| Explore Products | `http://localhost:3000/explore` | Everyone |
| Product Detail | `http://localhost:3000/product/:id` | Seller (to mint) & Customer (to buy) |
| Seller Dashboard | `http://localhost:3000/retailer/dashboard` | Seller only (needs Seller login) |
| Customer Dashboard | `http://localhost:3000/user/dashboard` | Customer only (needs User login) |
| Verify Warranty | `http://localhost:3000/verifynft` | Anyone (connect wallet to verify) |

---

## Troubleshooting

- **MetaMask "Nonce too high" error**: If you restart the Hardhat node, MetaMask remembers old transaction nonces. Fix: MetaMask -> Settings -> Advanced -> **Clear Activity Tab Data**.
- **"Connect Wallet" button not appearing**: Make sure the MetaMask extension is installed and the Localhost 8545 network is selected.
- **"Create Warranty Card NFT" button not showing**: You must be logged in as a **Seller** AND have MetaMask connected with the **Seller account (Account 0)**. The button only appears when `isWeb3Enabled && isSellerAuthenticated && hasWarranty` are all true.
- **Transaction fails with "Product_Creator_Unidentified"**: You are trying to mint with the wrong MetaMask account. Switch to Account 0 (the deployer).
