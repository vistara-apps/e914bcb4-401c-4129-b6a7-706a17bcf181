export const LOTTERY_CONFIG = {
  TICKET_PRICE: 0.01, // ETH
  CHARITY_PERCENTAGE: 0.1, // 10% to charity
  PLATFORM_FEE: 0.05, // 5% platform fee
  DRAW_INTERVAL: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
} as const;

export const MOCK_CHARITIES: Array<{
  charityID: string;
  name: string;
  description: string;
  donationAddress: string;
  voteCount: number;
  totalDonated: number;
}> = [
  {
    charityID: '1',
    name: 'Clean Water Initiative',
    description: 'Providing clean water access to underserved communities worldwide',
    donationAddress: '0x1234...5678',
    voteCount: 1250,
    totalDonated: 15.7,
  },
  {
    charityID: '2',
    name: 'Education for All',
    description: 'Supporting educational programs in developing regions',
    donationAddress: '0x2345...6789',
    voteCount: 980,
    totalDonated: 12.3,
  },
  {
    charityID: '3',
    name: 'Climate Action Fund',
    description: 'Funding renewable energy and climate resilience projects',
    donationAddress: '0x3456...7890',
    voteCount: 1450,
    totalDonated: 18.9,
  },
];

export const MOCK_ANALYTICS = {
  totalTicketsSold: 15420,
  totalPrizesPaid: 89.7,
  totalCharityDonations: 47.2,
  activeUsers: 3240,
  currentPrizePool: 12.5,
};
