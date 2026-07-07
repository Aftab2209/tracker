'use client';

import { ChevronRight } from 'lucide-react';

interface RankingItemProps {
  title: string;
  emoji: string;
  bgColor: string;
  duration: string;
  startDate: string;
  onItemClick?: () => void;
}

export function RankingItem({
  title,
  emoji,
  bgColor,
  duration,
  startDate,
  onItemClick,
}: RankingItemProps) {
  return (
    <button
      onClick={onItemClick}
      className="w-full px-4 py-3 group hover:opacity-80 active:scale-95 transition-all"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-105 transition-transform"
          style={{ backgroundColor: bgColor }}
        >
          {emoji}
        </div>

        <div className="flex-1 text-left min-w-0">
          <h3 className="text-white font-semibold text-sm truncate">{title}</h3>
          <p className="text-gray-500 text-xs mt-0.5">Since {startDate}</p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="text-right">
            <p className="text-white font-bold text-xs">{duration}</p>
            <p className="text-gray-500 text-xs font-medium">OWNED FOR</p>
          </div>
          <ChevronRight size={18} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
        </div>
      </div>
    </button>
  );
}
