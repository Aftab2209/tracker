'use client';

import { Filter } from 'lucide-react';

interface RankingsHeaderProps {
  onFilterClick?: () => void;
}

export function RankingsHeader({ onFilterClick }: RankingsHeaderProps) {
  return (
    <div className="w-full bg-black px-6 pt-4 pb-6 flex items-center justify-between border-b border-gray-900">
      <h1 className="text-white text-2xl font-bold">Rankings</h1>
      <button
        onClick={onFilterClick}
        className="p-2 hover:bg-gray-900 rounded-lg transition-colors active:scale-95"
      >
        <Filter size={20} className="text-orange-500" strokeWidth={2.5} />
      </button>
    </div>
  );
}
