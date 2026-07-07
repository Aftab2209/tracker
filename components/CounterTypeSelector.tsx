'use client';

import { useState } from 'react';
import { Clock, Hash, Calendar } from 'lucide-react';

type CounterType = 'timer' | 'count' | 'date';

interface CounterTypeSelectorProps {
  selectedType?: CounterType;
  onChange?: (type: CounterType) => void;
}

export function CounterTypeSelector({ selectedType = 'timer', onChange }: CounterTypeSelectorProps) {
  const [active, setActive] = useState<CounterType>(selectedType);

  const handleSelect = (type: CounterType) => {
    setActive(type);
    onChange?.(type);
  };

  const types: { id: CounterType; label: string; icon: React.ReactNode }[] = [
    { id: 'timer', label: 'Timer', icon: <Clock size={18} /> },
    { id: 'count', label: 'Count', icon: <Hash size={18} /> },
    { id: 'date', label: 'Date', icon: <Calendar size={18} /> },
  ];

  return (
    <div className="flex gap-3">
      {types.map((type) => (
        <button
          key={type.id}
          onClick={() => handleSelect(type.id)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-all duration-300 ${
            active === type.id
              ? 'bg-gray-700 text-orange-500'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          {type.icon}
          <span className="text-sm font-medium">{type.label}</span>
        </button>
      ))}
    </div>
  );
}
