'use client';

import { useState } from 'react';
import { StatusBar } from '@/components/StatusBar';
import { EditCounterHeader } from '@/components/EditCounterHeader';
import { IconSelector } from '@/components/IconSelector';
import { CounterTypeSelector } from '@/components/CounterTypeSelector';
import { RecurringReminder } from '@/components/RecurringReminder';

interface EditCounterPageProps {
  params: {
    id: string;
  };
}

export default function EditCounterPage({ params }: EditCounterPageProps) {
  const [counterName, setCounterName] = useState('Apple Watch Ultra 2');
  const [selectedIcon, setSelectedIcon] = useState(1);
  const [counterType, setCounterType] = useState('timer');
  const [startDate, setStartDate] = useState('12 Oct 2024');
  const [ownershipCost, setOwnershipCost] = useState('$799.00');
  const [category, setCategory] = useState('Gadgets');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderFrequency, setReminderFrequency] = useState('weekly');
  const [internalNotes, setInternalNotes] = useState('');

  const handleSave = () => {
    // Handle save action
  };

  const handleDelete = () => {
    // Handle delete action
  };

  return (
    <div className="counter-container max-w-md mx-auto">
      <StatusBar />
      <EditCounterHeader onSave={handleSave} />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-32 scrollbar-hide space-y-6">
        {/* General Information Section */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            General Information
          </h2>
          <div className="bg-gray-900 rounded-2xl p-4 space-y-4">
            {/* Counter Name Input */}
            <input
              type="text"
              value={counterName}
              onChange={(e) => setCounterName(e.target.value)}
              className="w-full bg-gray-800 text-white text-xl font-semibold px-0 py-2 border-0 outline-none focus:border-b-2 focus:border-orange-500 transition-colors"
            />

            {/* Icon Selector */}
            <IconSelector selectedId={selectedIcon} onChange={setSelectedIcon} />
          </div>
        </div>

        {/* Counter Configuration Section */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Counter Configuration
          </h2>
          <div className="bg-gray-900 rounded-2xl p-4 space-y-4">
            {/* Counter Type Selector */}
            <CounterTypeSelector selectedType={counterType} onChange={setCounterType} />

            {/* Form Fields */}
            <div className="space-y-3 pt-2">
              {/* Start Date */}
              <div className="flex items-center justify-between py-2 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">📅</span>
                  <span className="text-gray-300">Start Date</span>
                </div>
                <span className="text-white font-medium">{startDate}</span>
              </div>

              {/* Ownership Cost */}
              <div className="flex items-center justify-between py-2 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">💲</span>
                  <span className="text-gray-300">Ownership Cost</span>
                </div>
                <span className="text-white font-medium">{ownershipCost}</span>
              </div>

              {/* Category */}
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">🏷️</span>
                  <span className="text-gray-300">Category</span>
                </div>
                <span className="text-white font-medium">{category}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Preferences
          </h2>
          <div className="bg-gray-900 rounded-2xl p-4 space-y-6">
            {/* Recurring Reminders */}
            <RecurringReminder
              enabled={reminderEnabled}
              frequency={reminderFrequency}
              onEnabledChange={setReminderEnabled}
              onFrequencyChange={setReminderFrequency}
            />

            {/* Internal Notes */}
            <div className="space-y-2">
              <h3 className="text-gray-400 text-xs font-semibold tracking-wider">
                INTERNAL NOTES
              </h3>
              <textarea
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Add details about purchase or habits..."
                className="w-full bg-gray-800 text-gray-300 placeholder-gray-600 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500 transition-all resize-none"
                rows={4}
              />
            </div>
          </div>
        </div>

        {/* Delete Counter Button */}
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-400 transition-colors font-semibold text-center w-full py-2"
        >
          Delete Counter
        </button>
      </div>

      {/* Save Changes Button - Fixed at Bottom */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto px-6 py-4 bg-black border-t border-gray-800">
        <button
          onClick={handleSave}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg py-3 rounded-full transition-all duration-300 active:scale-95"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
