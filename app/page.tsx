'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { TabNavigation } from '@/components/TabNavigation';
import { CounterCard } from '@/components/CounterCard';
import { BottomNavigation } from '@/components/BottomNavigation';

// Mock counter data
const COUNTER_DATA = [
  {
    number: 2,
    unit: 'YEARS',
    title: 'Quit Alcohol',
    startDate: 'Started on 10 Oct',
    bgColor: '#8B5A2B',
    emoji: '🍷',
  },
  {
    number: 7,
    unit: 'WEEKS',
    title: 'Stop Smoking',
    startDate: 'Started on 14 Dec',
    bgColor: '#DAA520',
    emoji: '🚬',
  },
  {
    number: 5,
    unit: 'HOURS',
    title: 'Quit Vaping',
    startDate: 'Started on 4 Feb',
    bgColor: '#1E40AF',
    emoji: '💨',
  },
  {
    number: 13,
    unit: 'DAYS',
    title: 'No Junk Food',
    startDate: 'Started on 22 Jan',
    bgColor: '#7C3AED',
    emoji: '🍔',
  },
  {
    number: 42,
    unit: 'DAYS',
    title: 'Meditation',
    startDate: 'Started on 01 Jan',
    bgColor: '#10B981',
    emoji: '🧘',
  },
  {
    number: 150,
    unit: 'DAYS',
    title: 'Subscription',
    startDate: 'Started on 12 Sep',
    bgColor: '#EC4899',
    emoji: '📚',
  },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="counter-container max-w-md mx-auto">
      {/* Header */}
      <Header />

      {/* Search Bar */}
      <SearchBar />

      {/* Tab Navigation */}
      <TabNavigation onTabChange={setActiveTab} />

      {/* Main Content - Counter Grid */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-20">
        <div className="grid grid-cols-2 gap-4">
          {COUNTER_DATA.map((counter, index) => (
            <CounterCard key={index} {...counter} index={index} />
          ))}
        </div>

        {/* Footer text */}
        <div className="mt-8 pb-4 text-center">
          <p className="text-gray-600 text-xs">APEX PREMIUM TRACKING</p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation active="counters" />
    </div>
  );
}
