'use client';

import { Clock, TrendingDown } from 'lucide-react';
import { useState } from 'react';

interface SortToggleProps {
  onSortChange?: (sortType: 'oldest' | 'bestValue') => void;
}

export function SortToggle({ onSortChange }: SortToggleProps) {
  const [activeSort, setActiveSort] = useState<'oldest' | 'bestValue'>('oldest');

  const handleSort = (sortType: 'oldest' | 'bestValue') => {
    setActiveSort(sortType);
    onSortChange?.(sortType);
  };

  return (
    <div className="w-full bg-black px-6 py-4 space-y-4">
      <div className="flex gap-3">
        <button
          onClick={() => handleSort('oldest')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeSort === 'oldest'
              ? 'bg-gray-800 text-white'
              : 'bg-gray-900 text-gray-400 hover:text-gray-200'
          }`}
        >
          <Clock size={16} />
          <span>Oldest</span>
        </button>

        <button
          onClick={() => handleSort('bestValue')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeSort === 'bestValue'
              ? 'bg-gray-800 text-white'
              : 'bg-gray-900 text-gray-400 hover:text-gray-200'
          }`}
        >
          <TrendingDown size={16} />
          <span>Best Value</span>
        </button>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-gray-400 text-sm font-medium">
          Sorted by <span className="text-white">Purchase Date</span>
        </span>
        <button className="p-1 hover:bg-gray-900 rounded transition-colors">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="text-orange-500"
          >
            <path
              d="M3 6l5-5 5 5M3 10l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
