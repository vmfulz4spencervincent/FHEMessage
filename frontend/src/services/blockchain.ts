import { ethers } from 'ethers';

const ABI = [
  'function registerEncryptionKey(bytes32 keyHash)',
  'function sendMessage(address to, bytes32 encryptedContent)',
  'function getMessageCount(address user) view returns (uint256)',
  'function getMessage(address user, uint256 index) view returns (address from, address to, bytes32 encryptedContent, uint256 timestamp)'
];

const CONTRACT_ADDRESS = (import.meta as any).env?.VITE_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';

export class MessagingService {
  private provider: ethers.BrowserProvider | null = null;
  private signer: ethers.Signer | null = null;
  private contract: ethers.Contract | null = null;

  async init() {
    if (!window.ethereum) throw new Error('MetaMask not found');
    this.provider = new ethers.BrowserProvider(window.ethereum as any);
    this.signer = await this.provider.getSigner();
    this.contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, this.signer);
  }

  async registerKey(plaintextPubKey: string) {
    if (!this.contract) await this.init();
    const keyHash = ethers.keccak256(ethers.toUtf8Bytes(plaintextPubKey));
    const tx = await this.contract!.registerEncryptionKey(keyHash);
    return await tx.wait();
  }

  async sendMessage(to: string, plaintext: string) {
    if (!this.contract) await this.init();
    const encryptedContent = ethers.keccak256(ethers.toUtf8Bytes(plaintext));
    const tx = await this.contract!.sendMessage(to, encryptedContent);
    return await tx.wait();
  }

  async listInbox(user: string) {
    if (!this.contract) await this.init();
    const count: bigint = await this.contract!.getMessageCount(user);
    const items = [] as Array<{ from: string; to: string; encryptedContent: string; timestamp: number }>;
    for (let i = 0n; i < count; i++) {
      const [from, to, encryptedContent, ts] = await this.contract!.getMessage(user, i);
      items.push({ from, to, encryptedContent, timestamp: Number(ts) });
    }
    return items;
  }
}

export const messagingService = new MessagingService();


