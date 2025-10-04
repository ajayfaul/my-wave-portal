const main = async () => {

    const waveContractFactory = await ethers.getContractFactory("WavePortal");
  
    const waveContract = await waveContractFactory.deploy({
      value: hre.ethers.utils.parseEther("0.001") 
    });
  
    await waveContract.deployTransaction.wait();
  
    console.log("Contract deployed to:", waveContract.address);
  
    /*
     * Get Contract balance
     */
  
    const contractBalance = await ethers.provider.getBalance(
      waveContract.address
    );
  
    console.log(
      "Contract balance:",
      ethers.utils.formatEther(contractBalance)
    );
  
    /*
     * Send Wave
     */
  
    const waveTxn = await waveContract.wave("A message!");
  
    await waveTxn.wait();
  
    /*
     * Get Contract balance to see what happened!
     */
  
    const newContractBalance = await ethers.provider.getBalance(waveContract.address);
  
    console.log(
      "Contract balance:",
      ethers.utils.formatEther(newContractBalance)
    );
  
    const allWaves = await waveContract.getAllWaves();
  
    console.log(allWaves);
  
  };
  
  const runMain = async () => {
    try {
      await main();
      process.exit(0); 
    } catch (error) {
      console.log(error);
      process.exit(1);
    }
  };
  
  runMain();
  