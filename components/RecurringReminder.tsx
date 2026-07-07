'use client';

import { useState } from 'react';
import { Bell } from 'lucide-react';

type ReminderFrequency = 'daily' | 'weekly' | 'monthly';

interface RecurringReminderProps {
  enabled?: boolean;
  frequency?: ReminderFrequency;
  onEnabledChange?: (enabled: boolean) => void;
  onFrequencyChange?: (frequency: ReminderFrequency) => void;
}

export function RecurringReminder({
  enabled = false,
  frequency = 'weekly',
  onEnabledChange,
  onFrequencyChange,
}: RecurringReminderProps) {
  const [isEnabled, setIsEnabled] = useState(enabled);
  const [currentFrequency, setCurrentFrequency] = useState<ReminderFrequency>(frequency);

  const handleToggle = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);
    onEnabledChange?.(newState);
  };

  const handleFrequencyChange = (freq: ReminderFrequency) => {
    setCurrentFrequency(freq);
    onFrequencyChange?.(freq);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell size={20} className="text-orange-500" />
          <span className="text-white font-medium">Recurring Reminders</span>
        </div>
        <button
          onClick={handleToggle}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
            isEnabled ? 'bg-orange-500' : 'bg-gray-700'
          }`}
        >
          <div
            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${
              isEnabled ? 'right-1' : 'left-1'
            }`}
          />
        </button>
      </div>

      {isEnabled && (
        <div className="flex gap-2 pl-8">
          {(['daily', 'weekly', 'monthly'] as ReminderFrequency[]).map((freq) => (
            <button
              key={freq}
              onClick={() => handleFrequencyChange(freq)}
              className={`px-4 py-1 rounded-full text-sm font-semibold transition-all duration-300 ${
                currentFrequency === freq
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {freq.charAt(0).toUpperCase() + freq.slice(1)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
