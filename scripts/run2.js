import { ethers } from "ethers";
const main = async () => {

    const [owner, randomPerson] = await hre.ethers.getSigners();
    const waveContractFactory = await hre.ethers.getContractFactory("WavePortal");
    const waveContract = await waveContractFactory.deploy();
    // await waveContract.deployed();
    console.log("Contract deployed to:", await waveContract.getAddress());
    console.log("Contract deployed by:", owner.address);

    const wavers = []; // Array to store waver addresses
    const waveCounts = new Map(); // Map to store wave counts

    await waveContract.getTotalWaves();

    const firstWaveTxn = await waveContract.wave();
    await firstWaveTxn.wait();

    wavers.push(await waveContract.getAddress()); // Store waver address
    const waverCount = waveCounts.get(owner.address) || 0;
    waveCounts.set(owner.address, waverCount + 1); // Increment waver's wave count

    await waveContract.getTotalWaves();

    const secondWaveTxn = await waveContract.connect(randomPerson).wave();
    await secondWaveTxn.wait();

    wavers.push(await randomPerson.getAddress()); // Store  waver address
    const randomPersonCount = waveCounts.get(randomPerson.address) || 0;
    waveCounts.set(randomPerson.address, randomPersonCount + 1); // Increment waver's wave count

    await waveContract.getTotalWaves();

    console.log("\nWaver addresses:", wavers);
    console.log("Wave counts:");
    for (const [address, count] of waveCounts.entries()) {
        console.log(`  ${address}: ${count}`);
    }
}

async function runMain() {
    try {
        await main();
        process.exit(0); // exit Node process without error
    } catch (error) {
        console.error(error);
        process.exit(1); // exit Node process while indicating an error
    }
}

runMain();
