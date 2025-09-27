'use client';

import { Ticket } from '@/lib/types';
import { Clock, Trophy, CheckCircle } from 'lucide-react';

interface TicketCardProps {
  ticket?: Ticket;
  variant: 'active' | 'claimed' | 'past';
  drawTime?: string;
  prizePool?: number;
}

export function TicketCard({ ticket, variant, drawTime, prizePool }: TicketCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'active':
        return 'border-accent border-opacity-50 bg-gradient-to-br from-accent from-opacity-5 to-transparent';
      case 'claimed':
        return 'border-green-400 border-opacity-50 bg-gradient-to-br from-green-400 from-opacity-5 to-transparent';
      case 'past':
        return 'border-gray-500 border-opacity-30 bg-surface bg-opacity-50';
      default:
        return 'border-gray-500 border-opacity-30';
    }
  };

  const getIcon = () => {
    switch (variant) {
      case 'active':
        return <Clock className="w-5 h-5 text-accent" />;
      case 'claimed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'past':
        return <Trophy className="w-5 h-5 text-gray-400" />;
      default:
        return null;
    }
  };

  const getStatus = () => {
    switch (variant) {
      case 'active':
        return 'Active Draw';
      case 'claimed':
        return 'Prize Claimed';
      case 'past':
        return 'Draw Completed';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className={`glass-card p-4 border ${getVariantStyles()} transition-all duration-200 hover:scale-105`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getIcon()}
          <span className="text-sm font-medium text-text-secondary">{getStatus()}</span>
        </div>
        {ticket && (
          <div className="text-right">
            <div className="text-lg font-bold text-fg">#{ticket.ticketNumber.toString().padStart(6, '0')}</div>
            <div className="text-xs text-text-secondary">Ticket ID</div>
          </div>
        )}
      </div>

      {variant === 'active' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Prize Pool</span>
            <span className="text-lg font-bold text-accent">{prizePool?.toFixed(2)} ETH</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Draw Time</span>
            <span className="text-sm font-medium text-fg">{drawTime}</span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <div className="bg-gradient-to-r from-accent to-red-400 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
          </div>
          <div className="text-xs text-text-secondary text-center">Drawing in progress...</div>
        </div>
      )}

      {variant === 'claimed' && ticket && (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Prize Won</span>
            <span className="text-lg font-bold text-green-400">{ticket.prizeAmount.toFixed(4)} ETH</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Draw Date</span>
            <span className="text-sm text-fg">{new Date(ticket.purchaseTimestamp).toLocaleDateString()}</span>
          </div>
        </div>
      )}

      {variant === 'past' && ticket && (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Result</span>
            <span className={`text-sm font-medium ${ticket.isWinner ? 'text-green-400' : 'text-gray-400'}`}>
              {ticket.isWinner ? 'Winner!' : 'No Prize'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Draw Date</span>
            <span className="text-sm text-fg">{new Date(ticket.purchaseTimestamp).toLocaleDateString()}</span>
          </div>
        </div>
      )}
    </div>
  );
}
