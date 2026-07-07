'use client';

import { useState, useEffect } from 'react';
import { Clock, Share2 } from 'lucide-react';

interface ElapsedTimeProps {
  startDate: Date;
}

export function ElapsedTime({ startDate }: ElapsedTimeProps) {
  const [elapsed, setElapsed] = useState({
    days: 430,
    hours: 14,
    minutes: 21,
    seconds: 9,
  });

  const [activeTab, setActiveTab] = useState('Days');

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => {
        const newSeconds = prev.seconds + 1;
        if (newSeconds === 60) {
          const newMinutes = prev.minutes + 1;
          if (newMinutes === 60) {
            const newHours = prev.hours + 1;
            if (newHours === 24) {
              return {
                days: prev.days + 1,
                hours: 0,
                minutes: 0,
                seconds: 0,
              };
            }
            return { ...prev, hours: newHours, minutes: 0, seconds: 0 };
          }
          return { ...prev, minutes: newMinutes, seconds: 0 };
        }
        return { ...prev, seconds: newSeconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 rounded-2xl p-6 mb-4">
      {/* Header with icon and share */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-orange-500" />
          <span className="text-xs font-bold text-gray-400 tracking-wider">ELAPSED TIME</span>
        </div>
        <button className="text-gray-500 hover:text-gray-300 active:scale-95 transition-transform">
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['Hours', 'Days', 'Weeks', 'Months', 'Years'].map((tab) => (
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

      {/* Time Display Grid */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="text-center">
          <div className="text-4xl font-black text-white mb-1">
            {String(elapsed.days).padStart(3, ' ')}
          </div>
          <div className="text-xs font-bold text-gray-400 tracking-wider">DAYS</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-white mb-1">
            {String(elapsed.hours).padStart(2, '0')}
          </div>
          <div className="text-xs font-bold text-gray-400 tracking-wider">HOURS</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-white mb-1">
            {String(elapsed.minutes).padStart(2, '0')}
          </div>
          <div className="text-xs font-bold text-gray-400 tracking-wider">MINUTES</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-white mb-1">
            {String(elapsed.seconds).padStart(2, '0')}
          </div>
          <div className="text-xs font-bold text-gray-400 tracking-wider">SECONDS</div>
        </div>
      </div>

      {/* Streak Info */}
      <div className="bg-gray-800/50 rounded-lg px-4 py-3 text-center border border-orange-500/20">
        <p className="text-xs font-bold text-orange-400 tracking-wider">
          STREAK ACTIVE SINCE JULY 2024
        </p>
      </div>
    </div>
  );
}
