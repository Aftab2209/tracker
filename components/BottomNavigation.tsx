'use client';

import { LayoutGrid, BarChart3, RotateCcw, Settings } from 'lucide-react';
import { useState } from 'react';

const NAV_ITEMS = [
  { icon: LayoutGrid, label: 'Counters', id: 'counters' },
  { icon: BarChart3, label: 'Rankings', id: 'rankings' },
  { icon: RotateCcw, label: 'History', id: 'history' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

interface BottomNavigationProps {
  onNavigate?: (id: string) => void;
  active?: string;
}

export function BottomNavigation({ onNavigate, active = 'counters' }: BottomNavigationProps) {
  const [activeNav, setActiveNav] = useState(active);

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    onNavigate?.(id);
  };

  return (
    <div className="w-full bg-black border-t border-gray-900 px-6 py-3">
      <div className="flex items-center justify-around">
        {NAV_ITEMS.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => handleNavClick(id)}
            className="group flex flex-col items-center gap-1 py-2 transition-all duration-300 active:scale-95"
          >
            <Icon
              size={24}
              className={`nav-icon transition-all duration-300 ${
                activeNav === id ? 'active text-orange-500' : 'inactive text-gray-500 group-hover:text-gray-300'
              }`}
            />
            <span className={`text-xs font-medium transition-colors duration-300 ${activeNav === id ? 'text-orange-500' : 'text-gray-500'}`}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
