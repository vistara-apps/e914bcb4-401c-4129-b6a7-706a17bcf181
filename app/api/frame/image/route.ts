import { NextRequest } from 'next/server';
import { MOCK_ANALYTICS } from '@/lib/constants';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tab = searchParams.get('tab') || 'lottery';
  const prize = parseFloat(searchParams.get('prize') || '12.5');
  const time = searchParams.get('time') || '23:45:12';

  let svgContent = '';

  switch (tab) {
    case 'lottery':
      svgContent = `
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#16213e;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="primary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#9333ea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#bg)"/>
        <text x="600" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="url(#primary)">🎰 CharityLotto DAO</text>
        <text x="600" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#94a3b8">Win Big, Give Back</text>

        <rect x="100" y="160" width="1000" height="200" rx="20" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <text x="600" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="#fbbf24">${prize.toFixed(2)} ETH</text>
        <text x="600" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#94a3b8">Current Prize Pool</text>
        <text x="600" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#06b6d4">⏰ ${time}</text>

        <rect x="100" y="400" width="300" height="60" rx="12" fill="url(#primary)"/>
        <text x="250" y="440" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="white">🎫 Buy Ticket</text>

        <rect x="450" y="400" width="300" height="60" rx="12" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <text x="600" y="440" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="white">📊 View Stats</text>
      `;
      break;

    case 'charity':
      svgContent = `
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#16213e;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="primary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#9333ea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#bg)"/>
        <text x="600" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="url(#primary)">❤️ CharityLotto DAO</text>
        <text x="600" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#94a3b8">Support Meaningful Causes</text>

        <rect x="100" y="160" width="1000" height="120" rx="16" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <text x="600" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#10b981">10% of All Sales</text>
        <text x="600" y="240" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#94a3b8">Go to Community-Voted Charities</text>

        <rect x="100" y="320" width="450" height="100" rx="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
        <text x="325" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white">Clean Water Initiative</text>
        <text x="325" y="375" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#94a3b8">Providing clean water access worldwide</text>
        <text x="325" y="395" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#06b6d4">1,250 votes</text>

        <rect x="650" y="320" width="450" height="100" rx="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
        <text x="875" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white">Education for All</text>
        <text x="875" y="375" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#94a3b8">Supporting educational programs</text>
        <text x="875" y="395" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#06b6d4">980 votes</text>
      `;
      break;

    case 'dao':
      svgContent = `
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#16213e;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="primary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#9333ea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#bg)"/>
        <text x="600" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="url(#primary)">🏛️ CharityLotto DAO</text>
        <text x="600" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#94a3b8">Shape the Future</text>

        <rect x="100" y="160" width="1000" height="200" rx="16" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <text x="600" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="white">Active Proposals</text>
        <text x="600" y="230" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#94a3b8">Vote on platform improvements</text>

        <text x="600" y="270" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="white">Increase Charity Allocation to 15%</text>
        <text x="600" y="295" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#94a3b8">Proposal to increase charity donations from 10% to 15%</text>

        <text x="400" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#10b981">78% Support</text>
        <text x="800" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#06b6d4">2 days left</text>

        <rect x="100" y="350" width="1000" height="12" rx="6" fill="rgba(255,255,255,0.2)"/>
        <rect x="100" y="350" width="780" height="12" rx="6" fill="url(#primary)"/>
      `;
      break;

    case 'stats':
      svgContent = `
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#16213e;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="primary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#9333ea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#bg)"/>
        <text x="600" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="url(#primary)">📊 CharityLotto DAO</text>
        <text x="600" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#94a3b8">Real-Time Transparency</text>

        <rect x="100" y="160" width="250" height="120" rx="12" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <text x="225" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#fbbf24">${MOCK_ANALYTICS.totalTicketsSold.toLocaleString()}</text>
        <text x="225" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#94a3b8">Tickets Sold</text>

        <rect x="400" y="160" width="250" height="120" rx="12" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <text x="525" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#10b981">${MOCK_ANALYTICS.totalPrizesPaid.toFixed(1)} ETH</text>
        <text x="525" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#94a3b8">Prizes Paid</text>

        <rect x="700" y="160" width="250" height="120" rx="12" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <text x="825" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#06b6d4">${MOCK_ANALYTICS.totalCharityDonations.toFixed(1)} ETH</text>
        <text x="825" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#94a3b8">Charity Donations</text>

        <rect x="1000" y="160" width="100" height="120" rx="12" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <text x="1050" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#9333ea">${MOCK_ANALYTICS.activeUsers.toLocaleString()}</text>
        <text x="1050" y="215" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#94a3b8">Active Users</text>

        <rect x="100" y="320" width="1000" height="120" rx="16" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <text x="600" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#fbbf24">${MOCK_ANALYTICS.currentPrizePool.toFixed(2)} ETH</text>
        <text x="600" y="385" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#94a3b8">Current Prize Pool</text>
        <rect x="200" y="400" width="800" height="12" rx="6" fill="rgba(255,255,255,0.2)"/>
        <rect x="200" y="400" width="600" height="12" rx="6" fill="#fbbf24"/>
      `;
      break;

    default:
      svgContent = `
        <rect width="1200" height="630" fill="#1a1a2e"/>
        <text x="600" y="315" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" fill="white">Invalid Tab</text>
      `;
  }

  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      ${svgContent}
    </svg>
  `;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=300',
    },
  });
}

