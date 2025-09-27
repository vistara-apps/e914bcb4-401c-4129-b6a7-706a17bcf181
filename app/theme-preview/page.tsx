'use client';

import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'default', name: 'Warm Social', description: 'Dark teal with coral accents' },
    { id: 'celo', name: 'Celo', description: 'Black with yellow accents' },
    { id: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
    { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
    { id: 'coinbase', name: 'Coinbase', description: 'Dark navy with Coinbase blue accents' },
  ] as const;

  return (
    <AppShell variant="minimal">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gradient mb-2">Theme Preview</h1>
          <p className="text-text-secondary">Choose your preferred theme</p>
        </div>

        <div className="grid gap-4">
          {themes.map((themeOption) => (
            <button
              key={themeOption.id}
              onClick={() => setTheme(themeOption.id)}
              className={`glass-card p-4 text-left transition-all duration-200 hover:scale-105 ${
                theme === themeOption.id 
                  ? 'border-accent border-opacity-50 bg-gradient-to-br from-accent from-opacity-10 to-transparent' 
                  : 'border-gray-500 border-opacity-30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-fg">{themeOption.name}</h3>
                  <p className="text-sm text-text-secondary">{themeOption.description}</p>
                </div>
                {theme === themeOption.id && (
                  <div className="w-4 h-4 bg-accent rounded-full"></div>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="glass-card p-6">
          <h3 className="font-semibold text-fg mb-4">Preview Components</h3>
          <div className="space-y-4">
            <button className="btn-primary w-full">Primary Button</button>
            <button className="btn-secondary w-full">Secondary Button</button>
            <div className="metric-card">
              <div className="text-lg font-bold text-accent">12.5 ETH</div>
              <div className="text-sm text-text-secondary">Sample Metric</div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
