const hre = require('hardhat');

async function main() {
  const { ethers } = hre;

  // resolve signer (supports empty accounts on remote networks)
  let deployer;
  const signers = await ethers.getSigners();
  if (signers && signers.length > 0) {
    deployer = signers[0];
  } else {
    const pk = process.env.PRIVATE_KEY;
    if (!pk || pk === 'your_private_key_here') {
      throw new Error('PRIVATE_KEY is not set. Please set it in ../.env');
    }
    deployer = new ethers.Wallet(pk, ethers.provider);
  }
  console.log('Deploying with:', deployer.address);

  const Messenger = await ethers.getContractFactory('EncryptedMessenger', deployer);
  const messenger = await Messenger.deploy();
  await messenger.waitForDeployment();

  const addr = await messenger.getAddress();
  console.log('EncryptedMessenger deployed at:', addr);

  console.log('\nSet this in your .env for the frontend:');
  console.log(`VITE_CONTRACT_ADDRESS=${addr}`);
}

main().catch((e) => { console.error(e); process.exit(1); });

