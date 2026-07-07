'use client';

import { useState, useRef, useEffect } from 'react';

const TABS = ['All', 'Habits', 'Product', 'Health', 'Fitness'];

interface TabNavigationProps {
  onTabChange?: (tab: string) => void;
}

export function TabNavigation({ onTabChange }: TabNavigationProps) {
  const [activeTab, setActiveTab] = useState('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    onTabChange?.(tab);

    // Smooth scroll the tab into view
    setTimeout(() => {
      const activeButton = scrollContainerRef.current?.querySelector('[data-active="true"]');
      if (activeButton) {
        activeButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }, 0);
  };

  return (
    <div className="w-full bg-black px-4 py-2 border-b border-gray-900">
      <div
        ref={scrollContainerRef}
        className="flex gap-1.5 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollBehavior: 'smooth' }}
      >
        {TABS.map((tab) => (
          <button
            key={tab}
            data-active={tab === activeTab}
            onClick={() => handleTabClick(tab)}
            className={`tab-button ${tab === activeTab ? 'active' : 'inactive'}`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
