'use client';

import { Charity } from '@/lib/types';
import { Heart, Users, TrendingUp } from 'lucide-react';

interface CharityCardProps {
  charity: Charity;
  variant: 'selected' | 'votable';
  onVote?: () => void;
}

export function CharityCard({ charity, variant, onVote }: CharityCardProps) {
  const isSelected = variant === 'selected';

  return (
    <div className={`glass-card p-4 border transition-all duration-200 hover:scale-105 ${
      isSelected 
        ? 'border-accent border-opacity-50 bg-gradient-to-br from-accent from-opacity-10 to-transparent' 
        : 'border-gray-500 border-opacity-30 hover:border-accent hover:border-opacity-30'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            isSelected ? 'bg-accent' : 'bg-surface'
          }`}>
            <Heart className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-accent'}`} />
          </div>
          <div>
            <h3 className="font-semibold text-fg">{charity.name}</h3>
            {isSelected && (
              <div className="flex items-center space-x-1 mt-1">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-xs text-accent font-medium">Currently Selected</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-text-secondary mb-4 leading-relaxed">
        {charity.description}
      </p>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">Votes</span>
          </div>
          <span className="font-semibold text-fg">{charity.voteCount.toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">Total Donated</span>
          </div>
          <span className="font-semibold text-accent">{charity.totalDonated.toFixed(2)} ETH</span>
        </div>

        {variant === 'votable' && (
          <button
            onClick={onVote}
            className="w-full btn-primary mt-4"
          >
            Vote for This Charity
          </button>
        )}
      </div>
    </div>
  );
}
