'use client';

import { useState } from 'react';

const ICONS = [
  { id: 1, emoji: '⌚', bgColor: '#8B5A2B' },
  { id: 2, emoji: '📱', bgColor: '#6366F1' },
  { id: 3, emoji: '🎯', bgColor: '#EC4899' },
  { id: 4, emoji: '🎪', bgColor: '#F59E0B' },
  { id: 5, emoji: '🍁', bgColor: '#EF4444' },
  { id: 6, emoji: '🌿', bgColor: '#10B981' },
];

interface IconSelectorProps {
  selectedId?: number;
  onChange?: (id: number) => void;
}

export function IconSelector({ selectedId = 1, onChange }: IconSelectorProps) {
  const [active, setActive] = useState(selectedId);

  const handleSelect = (id: number) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div className="space-y-3">
      <h3 className="text-gray-400 text-xs font-semibold tracking-wider">ICON IDENTITY</h3>
      <div className="flex gap-3">
        {ICONS.map((icon) => (
          <button
            key={icon.id}
            onClick={() => handleSelect(icon.id)}
            className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all duration-300 ${
              active === icon.id ? 'ring-2 ring-orange-500 scale-110' : 'hover:scale-105'
            }`}
            style={{
              backgroundColor: icon.bgColor,
              opacity: active === icon.id ? 1 : 0.7,
            }}
          >
            {icon.emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
