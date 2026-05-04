const hre = require("hardhat");

async function main() {
    // 1. Setup Accounts
    const signers = await hre.ethers.getSigners();
    const seller = signers[0]; // Account 0
    const customer = signers[1]; // Account 1
    
    console.log("=== Warrantify Local Testing Flow ===\n");
    console.log("Seller Address:  ", seller.address);
    console.log("Customer Address:", customer.address);

    // 2. Connect to the deployed contract
    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    const WarrantyCard = await hre.ethers.getContractAt("WarrantyCard", contractAddress);

    const tokenId = 0; // We will test the first token
    const warrantyDurationSeconds = 31536000; // 1 year

    // ==========================================
    // STEP 1: SELLER MINTS NFT & SETS DURATION
    // ==========================================
    console.log("\n[1] Seller is minting the Warranty NFT to the Customer...");
    let tx = await WarrantyCard.connect(seller).safeMint(customer.address, "ipfs://fake-metadata-uri");
    await tx.wait();
    console.log("✅ Minted Token ID:", tokenId);

    console.log(`[2] Seller is setting the warranty duration to 1 year (${warrantyDurationSeconds} seconds)...`);
    tx = await WarrantyCard.connect(seller).setDurationForTokenId(tokenId, warrantyDurationSeconds);
    await tx.wait();
    console.log("✅ Duration set.");

    // ==========================================
    // STEP 2: CUSTOMER VERIFIES AND ACTIVATES
    // ==========================================
    console.log("\n[3] Customer is verifying ownership...");
    const owner = await WarrantyCard.ownerOf(tokenId);
    console.log(`✅ Token ${tokenId} Owner:`, owner);
    if (owner === customer.address) {
        console.log("🎉 Ownership Verified: Customer successfully received the NFT!");
    } else {
        console.log("❌ Ownership Verification Failed.");
    }

    console.log("\n[4] Customer activates the warranty (simulating receiving the product)...");
    tx = await WarrantyCard.connect(customer).changeWarrantyPeriod(true, tokenId);
    await tx.wait();
    console.log("✅ Warranty Activated!");

    console.log("\n[5] Reading Warranty Data from Blockchain...");
    const startTime = await WarrantyCard.getStartTime(tokenId);
    const endTime = await WarrantyCard.getEndTime(tokenId);
    const duration = await WarrantyCard.getCurrentWarrantyDuration(tokenId);

    const startDate = new Date(startTime.toNumber() * 1000);
    const endDate = new Date(endTime.toNumber() * 1000);

    console.log(`✅ Warranty Duration: ${duration.toNumber() / (60 * 60 * 24)} days`);
    console.log(`✅ Start Time: ${startDate.toLocaleString()}`);
    console.log(`✅ End Time:   ${endDate.toLocaleString()}`);
    console.log("\n=== Test Completed Successfully! ===");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
