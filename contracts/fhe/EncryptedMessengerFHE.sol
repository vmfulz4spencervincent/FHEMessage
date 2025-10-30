// This file is moved out of the Hardhat compile path for Sepolia demos.
// See original source in commit history if needed.
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@fhevm/solidity/contracts/FHE.sol";

contract EncryptedMessengerFHE is Ownable, ReentrancyGuard {
    struct Message { address from; address to; ebytes encryptedContent; uint256 timestamp; }
    mapping(address => Message[]) private inbox;
    mapping(address => bytes) public userFhePublicKeys;
    event KeyRegistered(address indexed user, bytes pubkey);
    event MessageSent(address indexed from, address indexed to, uint256 index);
    function registerFhePublicKey(bytes calldata pubkey) external { userFhePublicKeys[msg.sender] = pubkey; emit KeyRegistered(msg.sender, pubkey); }
    function sendMessage(address to, ebytes calldata cipher) external nonReentrant { require(to != address(0), "invalid recipient"); inbox[to].push(Message({from: msg.sender, to: to, encryptedContent: cipher, timestamp: block.timestamp})); emit MessageSent(msg.sender, to, inbox[to].length - 1); }
    function getMessageCipher(address user, uint256 index) external view returns (ebytes) { require(index < inbox[user].length, "index oob"); return inbox[user][index].encryptedContent; }
    function reencryptFor(address user, uint256 index, bytes calldata viewerPubkey) external view returns (bytes memory reenc) { require(index < inbox[user].length, "index oob"); ebytes memory c = inbox[user][index].encryptedContent; reenc = FHE.reencrypt(c, viewerPubkey); }
}


