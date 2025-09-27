'use client';

import { useState } from 'react';
import { Loader2, ShoppingCart, Gift, Vote } from 'lucide-react';

interface TransactionButtonProps {
  variant: 'purchase' | 'claim' | 'vote';
  onTransaction: () => Promise<void>;
  disabled?: boolean;
  amount?: number;
  children?: React.ReactNode;
}

export function TransactionButton({ 
  variant, 
  onTransaction, 
  disabled = false, 
  amount,
  children 
}: TransactionButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (disabled || isLoading) return;
    
    setIsLoading(true);
    try {
      await onTransaction();
    } catch (error) {
      console.error('Transaction failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getIcon = () => {
    if (isLoading) return <Loader2 className="w-5 h-5 animate-spin" />;
    
    switch (variant) {
      case 'purchase':
        return <ShoppingCart className="w-5 h-5" />;
      case 'claim':
        return <Gift className="w-5 h-5" />;
      case 'vote':
        return <Vote className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getDefaultText = () => {
    switch (variant) {
      case 'purchase':
        return amount ? `Buy Ticket - ${amount} ETH` : 'Buy Ticket';
      case 'claim':
        return 'Claim Prize';
      case 'vote':
        return 'Cast Vote';
      default:
        return 'Submit';
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'purchase':
        return 'btn-primary';
      case 'claim':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
      case 'vote':
        return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
      default:
        return 'btn-primary';
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`flex items-center justify-center space-x-2 w-full ${getVariantStyles()}`}
    >
      {getIcon()}
      <span>{children || getDefaultText()}</span>
    </button>
  );
}
