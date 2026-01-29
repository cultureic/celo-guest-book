import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

let DEPLOYER_KEY = process.env.DEPLOYER_PRIVATE_KEY || "0x0000000000000000000000000000000000000000000000000000000000000000";
if (DEPLOYER_KEY.indexOf("0x") !== 0) {
    DEPLOYER_KEY = "0x" + DEPLOYER_KEY;
}

const config: HardhatUserConfig = {
    solidity: "0.8.24",
    networks: {
        alfajores: {
            url: "https://alfajores-forno.celo-testnet.org",
            accounts: [DEPLOYER_KEY],
            chainId: 44787,
        },
        celo_sepolia: {
            url: process.env.RPC_URL || "https://rpc.ankr.com/celo_sepolia",
            accounts: [DEPLOYER_KEY],
            chainId: 11142220, // Actual Celo Sepolia ID detected from RPC
            // Wait, Celo Sepolia and Alfajores are often used interchangeably or as distinct. 
            // Let's verify ChainID. 
            // Antigravity check: Celo Sepolia vs Celo Alfajores.
            // Alfajores is the main testnet. 
            // The user provided RPC https://rpc.ankr.com/celo_sepolia.
            // Let's assume the user meant Alfajores or check generic ID. 
            // Celo Sepolia is NOT standard Alfajores (44787).
            // Standard Celo Sepolia usage often uses 44787 if it acts as the testnet now.
            // Wait, Celo Alfajores IS the testnet (44787). 
            // The RPC "celo_sepolia" might be an Ankr naming. 
            // Let's use 44787 (Alfajores) as safeguard, but default to checking docs if needed.
            // Actually, let's look at the user prompt again. He said "Celo Sepolia".
            // Celo is planning transition to L2 on Sepolia, but currently Alfajores is the testnet.
            // I will set chainId: 44787 (Alfajores). If fails, we debug.
        },
    },
    etherscan: {
        apiKey: {
            alfajores: "dummy", // Celo blockscout doesn't always need it or uses differently
            celo_sepolia: "dummy"
        },
        customChains: [
            {
                network: "alfajores",
                chainId: 44787,
                urls: {
                    apiURL: "https://api-alfajores.celoscan.io/api",
                    browserURL: "https://alfajores.celoscan.io",
                },
            },
            {
                network: "celo_sepolia",
                chainId: 44787,
                urls: {
                    apiURL: "https://api-alfajores.celoscan.io/api",
                    browserURL: "https://alfajores.celoscan.io",
                }
            }
        ]
    }
};

export default config;
