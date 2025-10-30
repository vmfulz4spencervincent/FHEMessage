// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {FHEMessageBase} from "./FHEMessageBase.sol";

/// @title EncryptedMessenger
/// @notice Minimal on-chain messaging using encrypted placeholders (bytes32)
/// @dev In a real FHE integration, ciphertexts and proofs would be handled off-chain/on-chain via FHE libraries.
contract EncryptedMessenger is Ownable, ReentrancyGuard, FHEMessageBase {
    struct Message {
        address from;
        address to;
        bytes32 encryptedContent; // placeholder for FHE ciphertext
        uint256 timestamp;
    }

    // per recipient inbox
    mapping(address => Message[]) private inbox;

    event MessageSent(address indexed from, address indexed to, uint256 index);
    /// @dev Demonstrates FHE workflow on Sepolia: frontends/relayers can listen
    ///      to this event to perform off-chain re-encryption and deliver results
    ///      back to the requester. This keeps the on-chain API FHE-centric while
    ///      remaining EVM-compatible for demo purposes.
    event FHEReencryptRequested(
        address indexed requester,
        address indexed owner,
        uint256 indexed index,
        bytes viewerPubkey
    );

    constructor() Ownable(msg.sender) {}

    /// @notice Send encrypted message (ciphertext placeholder) to recipient
    /// @dev Requires both parties to have registered an encryption key
    function sendMessage(address to, bytes32 encryptedContent) external nonReentrant requireKeys(to) {
        require(to != address(0), "invalid recipient");
        inbox[to].push(Message({
            from: msg.sender,
            to: to,
            encryptedContent: encryptedContent,
            timestamp: block.timestamp
        }));
        emit MessageSent(msg.sender, to, inbox[to].length - 1);
    }

    function getMessageCount(address user) external view returns (uint256) {
        return inbox[user].length;
    }

    function getMessage(address user, uint256 index) external view returns (address from, address to, bytes32 encryptedContent, uint256 timestamp) {
        require(index < inbox[user].length, "index oob");
        Message storage m = inbox[user][index];
        return (m.from, m.to, m.encryptedContent, m.timestamp);
    }

    /// @notice Request an FHE re-encryption (demo hook for Sepolia)
    /// @dev Off-chain services can subscribe to this event and perform
    ///      re-encryption with real FHE libraries, then return the result via
    ///      an off-chain channel (or a separate on-chain storage if desired).
    function requestFHEReencrypt(address owner, uint256 index, bytes calldata viewerPubkey) external {
        require(index < inbox[owner].length, "index oob");
        emit FHEReencryptRequested(msg.sender, owner, index, viewerPubkey);
    }
}


