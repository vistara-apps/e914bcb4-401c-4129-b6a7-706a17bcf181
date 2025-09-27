'use client';

import { AnalyticsData } from '@/lib/types';
import { TrendingUp, Users, Trophy, Heart, DollarSign } from 'lucide-react';

interface AnalyticsDisplayProps {
  data: AnalyticsData;
}

export function AnalyticsDisplay({ data }: AnalyticsDisplayProps) {
  const metrics = [
    {
      label: 'Total Tickets Sold',
      value: data.totalTicketsSold.toLocaleString(),
      icon: Trophy,
      color: 'text-accent',
      bgColor: 'bg-accent bg-opacity-10',
    },
    {
      label: 'Prizes Distributed',
      value: `${data.totalPrizesPaid.toFixed(2)} ETH`,
      icon: DollarSign,
      color: 'text-green-400',
      bgColor: 'bg-green-400 bg-opacity-10',
    },
    {
      label: 'Charity Donations',
      value: `${data.totalCharityDonations.toFixed(2)} ETH`,
      icon: Heart,
      color: 'text-red-400',
      bgColor: 'bg-red-400 bg-opacity-10',
    },
    {
      label: 'Active Users',
      value: data.activeUsers.toLocaleString(),
      icon: Users,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400 bg-opacity-10',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Current Prize Pool - Featured */}
      <div className="glass-card p-6 border border-accent border-opacity-30 bg-gradient-to-br from-accent from-opacity-5 to-transparent">
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-text-secondary mb-1">Current Prize Pool</h3>
          <div className="text-3xl font-bold text-gradient mb-2">
            {data.currentPrizePool.toFixed(2)} ETH
          </div>
          <div className="flex items-center justify-center space-x-1">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400 font-medium">Growing</span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="flex items-center space-x-3 mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${metric.bgColor}`}>
                <metric.icon className={`w-4 h-4 ${metric.color}`} />
              </div>
            </div>
            <div className="space-y-1">
              <div className={`text-lg font-bold ${metric.color}`}>
                {metric.value}
              </div>
              <div className="text-xs text-text-secondary leading-tight">
                {metric.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Impact Summary */}
      <div className="glass-card p-4">
        <h4 className="font-semibold text-fg mb-3">Community Impact</h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Charity Impact Rate</span>
            <span className="text-sm font-medium text-accent">10%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Platform Transparency</span>
            <span className="text-sm font-medium text-green-400">100%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Fair Play Guarantee</span>
            <span className="text-sm font-medium text-green-400">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
