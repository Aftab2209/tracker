'use client';

import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface DetailHeaderProps {
  onBack: () => void;
  title: string;
  emoji: string;
  startDate: string;
  id?: string | number;
}

export function DetailHeader({ onBack, title, emoji, startDate, id = '0' }: DetailHeaderProps) {
  const router = useRouter();
  return (
    <div className="px-4 py-3 border-b border-gray-800">
      {/* Navigation Header */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-blue-400 active:scale-95 transition-transform"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="text-xs font-medium">Back</span>
        </button>
        <h1 className="text-white font-semibold text-sm">Details</h1>
        <button 
          onClick={() => router.push(`/edit/${id}`)}
          className="text-orange-500 hover:text-orange-400 active:scale-95 transition-transform"
        >
          <span className="text-xs font-medium">Edit</span>
        </button>
      </div>

      {/* Title Section */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-lg font-bold text-white">{title}</h2>
          <span className="text-2xl">{emoji}</span>
        </div>
        <p className="text-gray-400 text-xs">{startDate}</p>
      </div>
    </div>
  );
}
