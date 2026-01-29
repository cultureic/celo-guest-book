const hre = require("hardhat");

async function main() {
    console.log("Deploying GuestBook to Celo...");

    // Get the ContractFactory and Signers here.
    const GuestBook = await hre.ethers.getContractFactory("GuestBook");

    // Deploy the contract
    const guestBook = await GuestBook.deploy();

    await guestBook.waitForDeployment();

    const address = await guestBook.getAddress();

    console.log(`GuestBook deployed to: ${address}`);
    console.log("Save this address for the Frontend integration!");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
