'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RankingsHeader } from '@/components/RankingsHeader';
import { SortToggle } from '@/components/SortToggle';
import { CategoryTabs } from '@/components/CategoryTabs';
import { RankingItem } from '@/components/RankingItem';
import { SummaryInsight } from '@/components/SummaryInsight';
import { BottomNavigation } from '@/components/BottomNavigation';

// Mock ranking data
const RANKING_DATA = [
  {
    id: 0,
    title: 'Netflix Premium',
    emoji: '📺',
    bgColor: '#7C2C3D',
    duration: '5y 9m',
    startDate: '05 May 2019',
    category: 'Subscriptions',
  },
  {
    id: 1,
    title: 'Gym Membership',
    emoji: '💪',
    bgColor: '#8B5A2B',
    duration: '3y 1m',
    startDate: '12 Jan 2022',
    category: 'Health',
  },
  {
    id: 2,
    title: 'iPhone 15 Pro',
    emoji: '📱',
    bgColor: '#1E3A4A',
    duration: '1y 4m',
    startDate: '22 Sep 2023',
    category: 'Electronics',
  },
  {
    id: 3,
    title: 'Coffee Machine',
    emoji: '☕',
    bgColor: '#6B5B3A',
    duration: '1y 2m',
    startDate: '18 Nov 2023',
    category: 'House',
  },
  {
    id: 4,
    title: 'Leica Q3',
    emoji: '📷',
    bgColor: '#3A3A4A',
    duration: '0y 6m',
    startDate: '10 Aug 2024',
    category: 'Electronics',
  },
];

export default function RankingsPage() {
  const router = useRouter();
  const [activeSort, setActiveSort] = useState<'oldest' | 'bestValue'>('oldest');
  const [activeCategory, setActiveCategory] = useState('All Items');

  const handleItemClick = (id: number) => {
    router.push(`/detail/${id}`);
  };

  const filteredData =
    activeCategory === 'All Items'
      ? RANKING_DATA
      : RANKING_DATA.filter((item) => item.category === activeCategory);

  return (
    <div className="counter-container max-w-md mx-auto">
      <RankingsHeader />
      <SortToggle onSortChange={setActiveSort} />
      <CategoryTabs onCategoryChange={setActiveCategory} />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide bg-black">
        <div className="divide-y divide-gray-900">
          {filteredData.map((item) => (
            <RankingItem
              key={item.id}
              title={item.title}
              emoji={item.emoji}
              bgColor={item.bgColor}
              duration={item.duration}
              startDate={item.startDate}
              onItemClick={() => handleItemClick(item.id)}
            />
          ))}
        </div>

        <SummaryInsight />
      </div>

      <BottomNavigation active="rankings" />
    </div>
  );
}
