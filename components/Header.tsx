'use client';

import { Plus, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';
import { AddCounterModal } from './AddCounterModal';

export function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-black px-4 py-3 flex items-center justify-between border-b border-gray-900">
        {/* Title */}
        <h1 className="text-white font-bold text-lg">Counters</h1>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="p-1.5 hover:bg-gray-900 rounded-lg transition-colors duration-200 active:scale-95"
          >
            <Plus size={20} className="text-orange-500" />
          </button>
          <button className="p-1.5 hover:bg-gray-900 rounded-lg transition-colors duration-200 active:scale-95">
            <MoreHorizontal size={20} className="text-orange-500" />
          </button>
        </div>
      </div>
      
      <AddCounterModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
