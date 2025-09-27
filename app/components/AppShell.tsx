'use client';

import { ReactNode } from 'react';
import { Heart, Trophy, Users, BarChart3 } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'minimal';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  if (variant === 'minimal') {
    return (
      <div className="min-h-screen bg-bg">
        <div className="container-app py-4">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card mx-4 mt-4 mb-6">
        <div className="container-app py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-accent to-red-400 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient">CharityLotto DAO</h1>
                <p className="text-sm text-text-secondary">Win Big, Give Back</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-text-secondary">Live</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-app pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card mx-4 mb-4 rounded-xl">
        <div className="flex items-center justify-around py-3">
          <NavItem icon={Trophy} label="Lottery" active />
          <NavItem icon={Heart} label="Charity" />
          <NavItem icon={Users} label="DAO" />
          <NavItem icon={BarChart3} label="Stats" />
        </div>
      </nav>
    </div>
  );
}

function NavItem({ 
  icon: Icon, 
  label, 
  active = false 
}: { 
  icon: any; 
  label: string; 
  active?: boolean; 
}) {
  return (
    <button className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200 ${
      active 
        ? 'text-accent bg-accent bg-opacity-10' 
        : 'text-text-secondary hover:text-fg'
    }`}>
      <Icon className="w-5 h-5" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}
