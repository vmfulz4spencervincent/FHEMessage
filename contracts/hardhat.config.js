require('dotenv').config({ path: '../.env' });
require('@nomicfoundation/hardhat-toolbox');

const SEPOLIA_URL = process.env.SEPOLIA_URL || 'https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID';
const PRIVATE_KEY = process.env.PRIVATE_KEY && process.env.PRIVATE_KEY !== 'your_private_key_here' ? [process.env.PRIVATE_KEY] : [];

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: '0.8.24',
  paths: {
    sources: 'src',
    tests: 'test',
    cache: 'cache',
    artifacts: 'artifacts'
  },
  networks: {
    sepolia: {
      url: SEPOLIA_URL,
      accounts: PRIVATE_KEY,
    },
    localhost: {
      url: 'http://127.0.0.1:8545'
    }
  }
};

