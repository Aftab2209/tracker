'use client';

import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface EditCounterHeaderProps {
  onSave: () => void;
}

export function EditCounterHeader({ onSave }: EditCounterHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
      <button
        onClick={() => router.back()}
        className="text-orange-500 hover:text-orange-400 transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <h1 className="text-white font-semibold text-lg">Edit Counter</h1>
      <button
        onClick={onSave}
        className="text-orange-500 hover:text-orange-400 transition-colors font-semibold text-sm"
      >
        Save
      </button>
    </div>
  );
}
