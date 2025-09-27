'use client';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  showPercentage?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'error';
  animated?: boolean;
}

export function ProgressBar({ 
  progress, 
  label, 
  showPercentage = true, 
  variant = 'default',
  animated = false 
}: ProgressBarProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'from-green-500 to-green-600';
      case 'warning':
        return 'from-yellow-500 to-yellow-600';
      case 'error':
        return 'from-red-500 to-red-600';
      default:
        return 'from-accent to-red-400';
    }
  };

  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-medium text-text-secondary">{label}</span>}
          {showPercentage && (
            <span className="text-sm font-medium text-fg">{clampedProgress.toFixed(0)}%</span>
          )}
        </div>
      )}
      
      <div className="w-full bg-surface rounded-full h-3 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getVariantStyles()} transition-all duration-500 ease-out ${
            animated ? 'animate-pulse' : ''
          }`}
          style={{ width: `${clampedProgress}%` }}
        >
          {animated && (
            <div className="h-full w-full bg-gradient-to-r from-transparent via-white via-opacity-20 to-transparent animate-pulse"></div>
          )}
        </div>
      </div>
    </div>
  );
}
