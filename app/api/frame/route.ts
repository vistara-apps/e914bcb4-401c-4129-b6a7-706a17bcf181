import { NextRequest, NextResponse } from 'next/server';
import { LOTTERY_CONFIG, MOCK_ANALYTICS } from '@/lib/constants';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tab = searchParams.get('tab') || 'lottery';

  // Mock current draw data
  const currentDraw = {
    drawID: 'draw-001',
    prizePoolAmount: 12.5,
    ticketPrice: LOTTERY_CONFIG.TICKET_PRICE,
    timeUntilDraw: '23:45:12',
  };

  // Generate frame image URL (in a real app, this would be a dynamic image generation service)
  const imageUrl = `${request.nextUrl.origin}/api/frame/image?tab=${tab}&prize=${currentDraw.prizePoolAmount}&time=${currentDraw.timeUntilDraw}`;

  // Frame metadata for Farcaster
  const frameMetadata = {
    'fc:frame': 'vNext',
    'fc:frame:image': imageUrl,
    'fc:frame:button:1': getButtonText(tab, 1),
    'fc:frame:button:2': getButtonText(tab, 2),
    'fc:frame:button:3': getButtonText(tab, 3),
    'fc:frame:button:4': getButtonText(tab, 4),
    'fc:frame:post_url': `${request.nextUrl.origin}/api/frame`,
  };

  // Add tab parameter to post_url
  frameMetadata['fc:frame:post_url'] += `?tab=${tab}`;

  return new Response(
    `<!DOCTYPE html>
    <html>
      <head>
        <meta property="og:title" content="CharityLotto DAO" />
        <meta property="og:description" content="Win Big, Give Back: Your Fair & Transparent Charitable Lottery" />
        <meta property="og:image" content="${imageUrl}" />
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${imageUrl}" />
        <meta property="fc:frame:button:1" content="${getButtonText(tab, 1)}" />
        <meta property="fc:frame:button:2" content="${getButtonText(tab, 2)}" />
        <meta property="fc:frame:button:3" content="${getButtonText(tab, 3)}" />
        <meta property="fc:frame:button:4" content="${getButtonText(tab, 4)}" />
        <meta property="fc:frame:post_url" content="${request.nextUrl.origin}/api/frame?tab=${tab}" />
      </head>
      <body>
        <h1>CharityLotto DAO Frame</h1>
        <p>Current tab: ${tab}</p>
        <img src="${imageUrl}" alt="CharityLotto DAO" />
      </body>
    </html>`,
    {
      headers: {
        'Content-Type': 'text/html',
      },
    }
  );
}

function getButtonText(tab: string, buttonIndex: number): string {
  switch (tab) {
    case 'lottery':
      if (buttonIndex === 1) return '🎫 Buy Ticket';
      if (buttonIndex === 2) return '📊 View Stats';
      if (buttonIndex === 3) return '❤️ Charity';
      if (buttonIndex === 4) return '🏛️ DAO';
      break;
    case 'charity':
      if (buttonIndex === 1) return '🗳️ Vote for Charity';
      if (buttonIndex === 2) return '📊 View Stats';
      if (buttonIndex === 3) return '🎰 Lottery';
      if (buttonIndex === 4) return '🏛️ DAO';
      break;
    case 'dao':
      if (buttonIndex === 1) return '🗳️ Vote on Proposal';
      if (buttonIndex === 2) return '📊 View Stats';
      if (buttonIndex === 3) return '🎰 Lottery';
      if (buttonIndex === 4) return '❤️ Charity';
      break;
    case 'stats':
      if (buttonIndex === 1) return '🎰 Play Lottery';
      if (buttonIndex === 2) return '❤️ Support Charity';
      if (buttonIndex === 3) return '🏛️ Join DAO';
      if (buttonIndex === 4) return '🔄 Refresh';
      break;
  }
  return '';
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { untrustedData } = body;

  // Handle frame interactions
  const buttonIndex = untrustedData.buttonIndex;
  const tab = new URL(request.url).searchParams.get('tab') || 'lottery';

  let nextTab = tab;
  let action = '';

  // Determine action based on button pressed
  if (buttonIndex === 1) {
    if (tab === 'lottery') {
      action = 'buy_ticket';
    } else if (tab === 'charity') {
      action = 'vote_charity';
    } else if (tab === 'dao') {
      action = 'vote_proposal';
    } else if (tab === 'stats') {
      nextTab = 'lottery';
    }
  } else if (buttonIndex === 2) {
    if (tab === 'lottery' || tab === 'charity' || tab === 'dao') {
      nextTab = 'stats';
    } else if (tab === 'stats') {
      nextTab = 'charity';
    }
  } else if (buttonIndex === 3) {
    if (tab === 'lottery') {
      nextTab = 'charity';
    } else if (tab === 'charity') {
      nextTab = 'lottery';
    } else if (tab === 'dao') {
      nextTab = 'lottery';
    } else if (tab === 'stats') {
      nextTab = 'dao';
    }
  } else if (buttonIndex === 4) {
    if (tab === 'lottery') {
      nextTab = 'dao';
    } else if (tab === 'charity') {
      nextTab = 'dao';
    } else if (tab === 'dao') {
      nextTab = 'charity';
    } else if (tab === 'stats') {
      // Refresh - stay on stats
      nextTab = 'stats';
    }
  }

  // Redirect to next frame state
  const redirectUrl = `${request.nextUrl.origin}/api/frame?tab=${nextTab}`;

  return NextResponse.redirect(redirectUrl);
}

