import React, { useState, useEffect, useContext } from "react";
import VerifyHero from "./VerifyHero";
import { InputField, CustomButton, Card } from "../UI";
import classes from "./VerifyNft.module.css";
import { useWeb3Contract, useMoralis } from "react-moralis";
import { useNotification } from "@web3uikit/core";
import abi from "../../Constants/abi.json";
import { productContext } from "../../Contexts";

const VerifyNft = () => {
	const { enableWeb3, isWeb3Enabled, account, Moralis, deactivateWeb3 } =
		useMoralis();
	const { getPurchasedProducts, purchasedProducts } = useContext(productContext);

	const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

	const [inputNum, setInputNum] = useState(null);
	const [ownerAddress, setOwnerAddress] = useState("");
	const [warrantyDuration, setWarrantyDuration] = useState(0);
	const [currentWalletAddress, setCurrentWalletAddress] = useState("");
	const [warrantyActive, setWarrantyActive] = useState(null); // null=not checked, true=active, false=expired

	const connectWallet = async () => {
		await enableWeb3();
		if (window.ethereum) {
			try {
				await window.ethereum.request({
					method: "wallet_switchEthereumChain",
					params: [{ chainId: "0x7a69" }], // 31337
				});
			} catch (switchError) {
				console.error("Failed to switch network", switchError);
			}
		}
		localStorage.setItem("connected", "walletconnect");
	};

	useEffect(() => {
		if (!isWeb3Enabled && localStorage.getItem("connected")) {
			enableWeb3();
		}

		setCurrentWalletAddress(account);
	}, [isWeb3Enabled]);

	useEffect(() => {
		console.log(account);
		Moralis.onAccountChanged((account) => {
			if (account == null) {
				window.localStorage.removeItem("connected");
				deactivateWeb3();
			}
		});
		
		getPurchasedProducts();
	}, []);

	const dispatch = useNotification();

	const { runContractFunction: getOwnerOfToken } = useWeb3Contract({
		abi,
		contractAddress,
		functionName: "ownerOf",
		params: {
			tokenId: inputNum,
		},
	});
	const { runContractFunction: getWarrantyDurationInSeconds } = useWeb3Contract(
		{
			abi,
			contractAddress,
			functionName: "getCurrentWarrantyDuration",
			params: {
				tokenId: inputNum,
			},
		},
	);

	const { runContractFunction: checkIsWarrantyActive } = useWeb3Contract({
		abi,
		contractAddress,
		functionName: "isWarrantyActive",
		params: { tokenId: inputNum },
	});

	const handleNotification = (message, title) => {
		dispatch({
			type: "info",
			message,
			title,
			position: "topR",
		});
	};

	const handleSuccess = async () => {
		handleNotification("Transaction Successful!", "Tx Notification");
	};

	const handleError = (error) => {
		console.log(error);
		setOwnerAddress("");
		handleNotification(
			"Transaction UnSuccessful! Make sure you are connected to the right account",
			"Tx Notification",
		);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setCurrentWalletAddress(account ? account.toLowerCase() : "");

		// Reset all results from previous query
		setOwnerAddress("");
		setWarrantyDuration(0);
		setWarrantyActive(null);

		try {
			// 1. Check if token exists by getting its owner
			const res = await getOwnerOfToken({
				params: { tokenId: inputNum },
				onError: () => {}, // handle below
			});

			// If ownerOf failed or returned nothing, the token doesn't exist
			if (!res) {
				handleNotification(
					"Token ID not found! This token may not have been minted yet on the current contract.",
					"Verification Failed"
				);
				return;
			}

			setOwnerAddress(res.toString().toLowerCase());
			handleNotification("Token found! Fetching warranty details...", "Tx Notification");

			// 2. Get warranty duration — only if token exists
			const warrantyBigNum = await getWarrantyDurationInSeconds({
				params: { tokenId: inputNum },
				onError: () => {},
			});
			if (warrantyBigNum) {
				setWarrantyDuration(parseInt(warrantyBigNum._hex) / (3600 * 24 * 365));
			}

			// 3. Check warranty active/expired — only if token exists
			const active = await checkIsWarrantyActive({
				params: { tokenId: inputNum },
				onError: () => {},
			});
			setWarrantyActive(!!active);
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<>
			<div className={classes.verify_nft_section}>
				<div className={classes.hero_section}>
					<VerifyHero />
				</div>
				<div className={classes.form_section}>
					<h2 className={classes.verify_text}>
						Check Your Product's <br />
						<span className={classes.verify_text_span}>Warranty</span>
					</h2>

					<Card width="450px" height="200px" padding="40px">
						<form className={classes.form} onSubmit={handleSubmit}>
							<div className={classes.inputs}>
								<InputField
									type="number"
									onChange={(e) => setInputNum(e.target.value)}
									label="Unique ID Number"
									name="nftID"
									placeholder="Unique ID Number"
									required
								/>
							</div>

							<div className={classes.btn}>
								<CustomButton label="Verify" filled />
							</div>
						</form>
					</Card>
					{isWeb3Enabled && ownerAddress && (
						<h4 className={classes.verify_text}>
							NFT is owned by {ownerAddress}
						</h4>
					)}
					{isWeb3Enabled && warrantyDuration > 0 && (
						<h4 className={classes.verify_text} style={{ paddingTop: "1rem" }}>
							Warranty Duration: {warrantyDuration}{" "}
							{warrantyDuration === 1 ? "Year" : "Years"}
						</h4>
					)}
					{/* Warranty status badge — powered by new isWarrantyActive() in v2 contract */}
					{warrantyActive !== null && (
						<h4
							className={classes.verify_text}
							style={{
								paddingTop: "1rem",
								color: warrantyActive ? "#22c55e" : "#ef4444",
								fontWeight: 700,
							}}
						>
							Warranty Status: {warrantyActive ? "✅ ACTIVE" : "❌ EXPIRED / NOT ACTIVATED"}
						</h4>
					)}
					{ownerAddress === currentWalletAddress && (
						<h4 className={classes.verify_text}>
							You are the owner of this NFT!
						</h4>
					)}

					{purchasedProducts && purchasedProducts.length > 0 && (
						<div style={{ marginTop: "2rem", width: "100%" }}>
							<h3 className={classes.verify_text}>Your Purchased Products</h3>
							<div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "1rem" }}>
								{purchasedProducts.map((p) => (
									<Card key={p._id} width="450px" padding="20px">
										<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
											<span style={{ fontSize: "1.1rem", fontWeight: "600", color: "#fff" }}>{p.title}</span>
											<span style={{ fontSize: "1rem", color: "#ccc" }}>Token ID: {p.tokenId !== undefined ? p.tokenId : "N/A"}</span>
										</div>
									</Card>
								))}
							</div>
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default VerifyNft;
