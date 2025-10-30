import React, { createContext, useContext, useEffect, useState } from 'react';
import { ethers } from 'ethers';

type WalletContextType = {
  isConnected: boolean;
  address?: string;
  chainId?: number;
  balance?: string;
  connect: () => Promise<void>;
  disconnect: () => void;
};

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string>();
  const [chainId, setChainId] = useState<number>();
  const [balance, setBalance] = useState<string>();

  const updateBalance = async (prov?: ethers.BrowserProvider, addr?: string) => {
    try {
      if (!prov || !addr) return;
      const wei = await prov.getBalance(addr);
      setBalance(ethers.formatEther(wei));
    } catch {}
  };

  const connect = async () => {
    if (!window.ethereum) throw new Error('MetaMask not found');
    const provider = new ethers.BrowserProvider(window.ethereum as any);
    await provider.send('eth_requestAccounts', []);
    const signer = await provider.getSigner();
    const addr = await signer.getAddress();
    const net = await provider.getNetwork();
    setAddress(addr);
    setChainId(Number(net.chainId));
    setIsConnected(true);
    await updateBalance(provider, addr);
  };

  const disconnect = () => {
    setIsConnected(false);
    setAddress(undefined);
    setBalance(undefined);
  };

  useEffect(() => {
    if (!window.ethereum) return;
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts && accounts.length > 0) {
        setAddress(accounts[0]);
        setIsConnected(true);
      } else {
        disconnect();
      }
    };
    const handleChainChanged = () => window.location.reload();
    (window.ethereum as any).on('accountsChanged', handleAccountsChanged);
    (window.ethereum as any).on('chainChanged', handleChainChanged);
    return () => {
      if (!window.ethereum) return;
      (window.ethereum as any).removeListener('accountsChanged', handleAccountsChanged);
      (window.ethereum as any).removeListener('chainChanged', handleChainChanged);
    };
  }, []);

  return (
    <WalletContext.Provider value={{ isConnected, address, chainId, balance, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
};


