'use client';

import { useState } from 'react';
import { Wallet } from 'lucide-react';

interface OwnershipCostProps {
  costPerDay: number;
  totalPaid: number;
  daysOwned: number;
  currency?: string;
}

export function OwnershipCost({
  costPerDay = 58.21,
  totalPaid = 24990,
  daysOwned = 430,
  currency = '₹',
}: OwnershipCostProps) {
  const [activeTab, setActiveTab] = useState('Total');

  const metrics = [
    {
      label: 'Cost per Day',
      value: `${currency}${costPerDay.toFixed(2)}`,
    },
    {
      label: 'Total Paid',
      value: `${currency}${totalPaid.toLocaleString()}`,
    },
    {
      label: 'Owned For',
      value: `${daysOwned} Days`,
    },
    {
      label: 'Average Daily Cost',
      value: `${currency}${costPerDay.toFixed(2)}`,
    },
  ];

  return (
    <div className="bg-gray-900 rounded-2xl p-6 mb-4">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Wallet className="w-5 h-5 text-orange-500" />
        <span className="text-xs font-bold text-gray-400 tracking-wider">OWNERSHIP COST</span>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['Hour', 'Day', 'Month', 'Year', 'Total'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 ${
              activeTab === tab
                ? 'bg-orange-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Metrics */}
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">{metric.label}</span>
            <span className="text-white font-semibold">{metric.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
