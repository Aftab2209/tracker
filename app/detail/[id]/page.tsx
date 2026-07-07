'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DetailHeader } from '@/components/DetailHeader';
import { ElapsedTime } from '@/components/ElapsedTime';
import { OwnershipCost } from '@/components/OwnershipCost';
import { PurchaseInfo } from '@/components/PurchaseInfo';

// Mock data for different counters
const COUNTER_DETAILS: Record<string, any> = {
  '0': {
    id: 0,
    title: 'Sony WH-1000XM5',
    emoji: '🎧',
    startDate: 'Started on 12 Jul 2024',
    purchaseDate: '12 Jul 2024',
    purchasePrice: 24990,
    category: 'Headphones',
    warranty: '2 Years',
    status: 'Active',
    daysOwned: 430,
    costPerDay: 58.21,
    totalPaid: 24990,
  },
  '1': {
    id: 1,
    title: 'Stop Smoking',
    emoji: '🚬',
    startDate: 'Started on 14 Dec',
    purchaseDate: 'N/A',
    purchasePrice: 0,
    category: 'Health',
    warranty: 'Lifetime',
    status: 'Active',
    daysOwned: 210,
    costPerDay: 0,
    totalPaid: 0,
  },
};

export default function DetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [showCloseModal, setShowCloseModal] = useState(false);

  const counter = COUNTER_DETAILS[params.id] || COUNTER_DETAILS['0'];

  const handleBack = () => {
    router.back();
  };

  const handleCloseCounter = () => {
    setShowCloseModal(true);
  };

  return (
    <div className="counter-container max-w-md mx-auto">
      {/* Header with back and edit buttons */}
      <DetailHeader
        onBack={handleBack}
        title={counter.title}
        emoji={counter.emoji}
        startDate={counter.startDate}
        id={params.id}
      />

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
        <div className="px-4 py-3">
          {/* Elapsed Time Card */}
          <ElapsedTime startDate={new Date(counter.startDate)} />

          {/* Ownership Cost Card */}
          {counter.costPerDay > 0 && (
            <OwnershipCost
              costPerDay={counter.costPerDay}
              totalPaid={counter.totalPaid}
              daysOwned={counter.daysOwned}
            />
          )}

          {/* Purchase Information */}
          <PurchaseInfo
            purchaseDate={counter.purchaseDate}
            purchasePrice={counter.purchasePrice}
            category={counter.category}
            warranty={counter.warranty}
            status={counter.status}
          />

          {/* Close Counter Button */}
          <div className="mt-6 mb-4">
            <button
              onClick={handleCloseCounter}
              className="w-full bg-orange-500 hover:bg-orange-600 active:scale-95 text-black font-bold py-4 px-6 rounded-full transition-all duration-200 shadow-lg"
            >
              Close Counter
            </button>
            <p className="text-gray-500 text-xs text-center mt-3">
              COUNTER WILL STOP RECORDING ONCE CLOSED.
            </p>
          </div>
        </div>
      </div>

      {/* Close Modal */}
      {showCloseModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end max-w-md mx-auto">
          <div className="w-full bg-gray-900 rounded-t-3xl p-6 animate-slide-up">
            <h2 className="text-white font-bold text-lg mb-2">Close Counter?</h2>
            <p className="text-gray-400 text-sm mb-6">
              {counter.title} will stop recording time once closed. You can always reopen it later.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCloseModal(false)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCloseModal(false);
                  router.back();
                }}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-black font-semibold py-3 px-4 rounded-lg transition-all duration-200 active:scale-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
