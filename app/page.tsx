'use client';

import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { TicketCard } from './components/TicketCard';
import { CharityCard } from './components/CharityCard';
import { NumberSelector } from './components/NumberSelector';
import { TransactionButton } from './components/TransactionButton';
import { ProgressBar } from './components/ProgressBar';
import { AnalyticsDisplay } from './components/AnalyticsDisplay';
import { MOCK_CHARITIES, MOCK_ANALYTICS, LOTTERY_CONFIG } from '@/lib/constants';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Ticket, LotteryDraw } from '@/lib/types';
import { Clock, Sparkles, Users, BarChart3 } from 'lucide-react';

export default function HomePage() {
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'lottery' | 'charity' | 'dao' | 'stats'>('lottery');
  const [timeUntilDraw, setTimeUntilDraw] = useState('23:45:12');
  const [userTickets, setUserTickets] = useState<Ticket[]>([]);

  // Mock current draw data
  const currentDraw: LotteryDraw = {
    drawID: 'draw-001',
    drawTimestamp: Date.now() + 24 * 60 * 60 * 1000,
    prizePoolAmount: 12.5,
    ticketPrice: LOTTERY_CONFIG.TICKET_PRICE,
    status: 'active',
    ticketIDs: [],
  };

  // Simulate countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hours = String(23 - now.getHours() % 24).padStart(2, '0');
      const minutes = String(59 - now.getMinutes()).padStart(2, '0');
      const seconds = String(59 - now.getSeconds()).padStart(2, '0');
      setTimeUntilDraw(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleNumberSelect = (numbers: number[]) => {
    setSelectedNumbers(numbers);
  };

  const handlePurchaseTicket = async () => {
    // Simulate ticket purchase
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newTicket: Ticket = {
      ticketID: `ticket-${Date.now()}`,
      drawID: currentDraw.drawID,
      userWalletAddress: '0x1234...5678',
      purchaseTimestamp: Date.now(),
      ticketNumber: Math.floor(Math.random() * 1000000),
      isWinner: false,
      prizeAmount: 0,
    };
    
    setUserTickets([...userTickets, newTicket]);
    setSelectedNumbers([]);
  };

  const handleVoteForCharity = async () => {
    // Simulate voting transaction
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  const renderLotteryTab = () => (
    <div className="space-y-6">
      {/* Current Draw Status */}
      <div className="glass-card p-6 text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-r from-accent to-red-400 rounded-full flex items-center justify-center glow-effect">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <div className="pulse-ring"></div>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gradient mb-2">Current Draw</h2>
        <div className="text-3xl font-bold text-fg mb-1">{currentDraw.prizePoolAmount.toFixed(2)} ETH</div>
        <div className="text-text-secondary mb-4">Prize Pool</div>
        
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Clock className="w-5 h-5 text-accent" />
          <span className="text-lg font-mono text-accent">{timeUntilDraw}</span>
        </div>
        
        <ProgressBar 
          progress={75} 
          label="Draw Progress" 
          animated 
        />
      </div>

      {/* Number Selection */}
      <NumberSelector onNumberSelect={handleNumberSelect} />

      {/* Purchase Button */}
      <TransactionButton
        variant="purchase"
        onTransaction={handlePurchaseTicket}
        amount={LOTTERY_CONFIG.TICKET_PRICE}
        disabled={selectedNumbers.length === 0}
      >
        {selectedNumbers.length === 0 
          ? 'Select numbers to continue' 
          : `Buy Ticket - ${LOTTERY_CONFIG.TICKET_PRICE} ETH`
        }
      </TransactionButton>

      {/* User Tickets */}
      {userTickets.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-fg">Your Tickets</h3>
          {userTickets.map((ticket) => (
            <TicketCard
              key={ticket.ticketID}
              ticket={ticket}
              variant="active"
              drawTime={timeUntilDraw}
              prizePool={currentDraw.prizePoolAmount}
            />
          ))}
        </div>
      )}
    </div>
  );

  const renderCharityTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient mb-2">Support Charities</h2>
        <p className="text-text-secondary">10% of all ticket sales go to community-voted charities</p>
      </div>

      <div className="space-y-4">
        {MOCK_CHARITIES.map((charity, index) => (
          <CharityCard
            key={charity.charityID}
            charity={charity}
            variant={index === 0 ? 'selected' : 'votable'}
            onVote={handleVoteForCharity}
          />
        ))}
      </div>
    </div>
  );

  const renderDAOTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient mb-2">DAO Governance</h2>
        <p className="text-text-secondary">Shape the future of CharityLotto DAO</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Users className="w-6 h-6 text-accent" />
          <h3 className="text-lg font-semibold text-fg">Active Proposals</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-surface p-4 rounded-lg">
            <h4 className="font-medium text-fg mb-2">Increase Charity Allocation to 15%</h4>
            <p className="text-sm text-text-secondary mb-3">
              Proposal to increase the percentage of ticket sales donated to charities from 10% to 15%.
            </p>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-text-secondary">Support: 78%</span>
              <span className="text-sm text-accent">2 days left</span>
            </div>
            <ProgressBar progress={78} variant="success" />
            <TransactionButton
              variant="vote"
              onTransaction={handleVoteForCharity}
            >
              Vote Yes
            </TransactionButton>
          </div>

          <div className="bg-surface p-4 rounded-lg">
            <h4 className="font-medium text-fg mb-2">Add Weekly Mini Draws</h4>
            <p className="text-sm text-text-secondary mb-3">
              Introduce smaller weekly draws alongside the main daily draws.
            </p>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-text-secondary">Support: 45%</span>
              <span className="text-sm text-accent">5 days left</span>
            </div>
            <ProgressBar progress={45} variant="warning" />
            <TransactionButton
              variant="vote"
              onTransaction={handleVoteForCharity}
            >
              Vote Yes
            </TransactionButton>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStatsTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient mb-2">Platform Analytics</h2>
        <p className="text-text-secondary">Real-time transparency into all platform activity</p>
      </div>

      <AnalyticsDisplay data={MOCK_ANALYTICS} />
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'lottery':
        return renderLotteryTab();
      case 'charity':
        return renderCharityTab();
      case 'dao':
        return renderDAOTab();
      case 'stats':
        return renderStatsTab();
      default:
        return renderLotteryTab();
    }
  };

  return (
    <AppShell>
      {/* Wallet Connection */}
      <div className="mb-6">
        <Wallet>
          <ConnectWallet>
            <div className="flex items-center space-x-3 glass-card p-4">
              <Avatar className="w-10 h-10" />
              <div>
                <Name className="font-semibold text-fg" />
                <div className="text-sm text-text-secondary">Connected to Base</div>
              </div>
            </div>
          </ConnectWallet>
        </Wallet>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 glass-card p-1 rounded-xl">
        {[
          { id: 'lottery', label: 'Lottery', icon: Sparkles },
          { id: 'charity', label: 'Charity', icon: Users },
          { id: 'dao', label: 'DAO', icon: Users },
          { id: 'stats', label: 'Stats', icon: BarChart3 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-accent text-white shadow-lg'
                : 'text-text-secondary hover:text-fg hover:bg-surface'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </AppShell>
  );
}
