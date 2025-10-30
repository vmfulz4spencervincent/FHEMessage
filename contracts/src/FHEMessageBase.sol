// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title FHEMessageBase
/// @notice FHE-style base (BlindBid-style) providing key registration and events.
/// @dev This contract doesn't perform on-chain FHE. It prepares interfaces and
///      storage to plug real FHE (fhEVM/oracle) later without breaking APIs.
abstract contract FHEMessageBase {
    // FHE public key (placeholder) per user. In a real fhEVM integration this could
    // be a serialized FHE public key or handle managed by the network.
    mapping(address => bytes32) public userEncryptionKeys;
    mapping(address => bool) public hasRegisteredKey;

    event KeyRegistered(address indexed user, bytes32 keyHash, uint256 timestamp);
    error KeyNotRegistered(address user);

    /// @notice Register user's encryption key (store hash/placeholder on-chain)
    /// @param keyHash Hash/identifier of user's FHE public key
    function registerEncryptionKey(bytes32 keyHash) public {
        userEncryptionKeys[msg.sender] = keyHash;
        hasRegisteredKey[msg.sender] = true;
        emit KeyRegistered(msg.sender, keyHash, block.timestamp);
    }

    /// @notice Enforce that both parties have registered keys (simple example)
    modifier requireKeys(address counterpart) {
        if (!hasRegisteredKey[msg.sender]) revert KeyNotRegistered(msg.sender);
        if (!hasRegisteredKey[counterpart]) revert KeyNotRegistered(counterpart);
        _;
    }
}


