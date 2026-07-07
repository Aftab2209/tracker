'use client';

import { BarChart3 } from 'lucide-react';

export function SummaryInsight() {
  return (
    <div className="px-6 py-6">
      <div className="rounded-2xl p-6 overflow-hidden" style={{ backgroundColor: '#5A4A2F' }}>
        <div className="flex items-start gap-4 mb-4">
          <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(255, 165, 0, 0.2)' }}>
            <BarChart3 size={24} className="text-orange-500" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold text-lg">Summary Insight</h3>
            <p className="text-gray-400 text-xs mt-1">Based on your tracked items</p>
          </div>
        </div>

        <p className="text-white text-sm leading-relaxed font-medium">
          Your <span className="text-orange-400 font-bold">Netflix Premium</span> subscription has the
          highest retention rate, while{' '}
          <span className="text-orange-400 font-bold">Leica Q3</span> currently has the highest cost-per-use ratio.
        </p>
      </div>
    </div>
  );
}
