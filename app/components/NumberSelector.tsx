'use client';

import { useState } from 'react';
import { Shuffle } from 'lucide-react';

interface NumberSelectorProps {
  onNumberSelect: (numbers: number[]) => void;
  maxNumbers?: number;
  range?: number;
}

export function NumberSelector({ 
  onNumberSelect, 
  maxNumbers = 6, 
  range = 49 
}: NumberSelectorProps) {
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);

  const toggleNumber = (number: number) => {
    const newSelection = selectedNumbers.includes(number)
      ? selectedNumbers.filter(n => n !== number)
      : selectedNumbers.length < maxNumbers
        ? [...selectedNumbers, number].sort((a, b) => a - b)
        : selectedNumbers;
    
    setSelectedNumbers(newSelection);
    onNumberSelect(newSelection);
  };

  const generateRandomNumbers = () => {
    const numbers: number[] = [];
    while (numbers.length < maxNumbers) {
      const num = Math.floor(Math.random() * range) + 1;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }
    const sortedNumbers = numbers.sort((a, b) => a - b);
    setSelectedNumbers(sortedNumbers);
    onNumberSelect(sortedNumbers);
  };

  const clearSelection = () => {
    setSelectedNumbers([]);
    onNumberSelect([]);
  };

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-fg">Select Your Numbers</h3>
        <div className="flex space-x-2">
          <button
            onClick={generateRandomNumbers}
            className="flex items-center space-x-1 px-3 py-1 bg-surface rounded-lg text-sm text-text-secondary hover:text-fg transition-colors duration-200"
          >
            <Shuffle className="w-4 h-4" />
            <span>Random</span>
          </button>
          <button
            onClick={clearSelection}
            className="px-3 py-1 bg-surface rounded-lg text-sm text-text-secondary hover:text-fg transition-colors duration-200"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {Array.from({ length: range }, (_, i) => i + 1).map((number) => (
          <button
            key={number}
            onClick={() => toggleNumber(number)}
            disabled={!selectedNumbers.includes(number) && selectedNumbers.length >= maxNumbers}
            className={`aspect-square rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedNumbers.includes(number)
                ? 'bg-accent text-white shadow-lg scale-110'
                : 'bg-surface text-text-secondary hover:bg-opacity-80 hover:text-fg disabled:opacity-30 disabled:cursor-not-allowed'
            }`}
          >
            {number}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-text-secondary">
          Selected: {selectedNumbers.length}/{maxNumbers}
        </div>
        {selectedNumbers.length > 0 && (
          <div className="flex space-x-1">
            {selectedNumbers.map((number) => (
              <div
                key={number}
                className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold"
              >
                {number}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
