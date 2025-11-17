'use client';

import { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import WalletConnect from '@/components/WalletConnect';

export default function DeFiBudgetBuddy() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');

  const handleWalletConnect = (address: string) => {
    setWalletAddress(address);
    setIsWalletConnected(true);
  };

  const handleDisconnect = () => {
    setWalletAddress('');
    setIsWalletConnected(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {!isWalletConnected ? (
        <WalletConnect onConnect={handleWalletConnect} />
      ) : (
        <Dashboard 
          walletAddress={walletAddress} 
          onDisconnect={handleDisconnect}
        />
      )}
    </div>
  );
}

