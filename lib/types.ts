export interface User {
  walletAddress: string;
  ticketHistory: string[];
  governanceVoteHistory: string[];
}

export interface LotteryDraw {
  drawID: string;
  drawTimestamp: number;
  winningNumber?: number;
  prizePoolAmount: number;
  ticketPrice: number;
  status: 'active' | 'drawing' | 'completed';
  ticketIDs: string[];
}

export interface Ticket {
  ticketID: string;
  drawID: string;
  userWalletAddress: string;
  purchaseTimestamp: number;
  ticketNumber: number;
  isWinner: boolean;
  prizeAmount: number;
}

export interface Charity {
  charityID: string;
  name: string;
  description: string;
  donationAddress: string;
  voteCount: number;
  totalDonated: number;
}

export interface Donation {
  donationID: string;
  charityID: string;
  amount: number;
  transactionHash: string;
  timestamp: number;
}

export interface AnalyticsData {
  totalTicketsSold: number;
  totalPrizesPaid: number;
  totalCharityDonations: number;
  activeUsers: number;
  currentPrizePool: number;
}
