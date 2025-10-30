import React from 'react';
import { Button, Space } from 'antd';
import { useWallet } from '../contexts/WalletContext';
import { ensureKeyRegistered } from '../utils/fhe';

export const WalletConnection: React.FC = () => {
  const { isConnected, address, balance, connect, disconnect } = useWallet();
  if (!isConnected) {
    return <Button type="primary" onClick={connect}>Connect Wallet</Button>;
  }
  return (
    <Space align="center">
      <span>{address?.slice(0,6)}...{address?.slice(-4)}</span>
      <span>{balance} ETH</span>
      <Button onClick={() => address && ensureKeyRegistered(address)}>Register Key</Button>
      <Button onClick={disconnect}>Disconnect</Button>
    </Space>
  );
};


