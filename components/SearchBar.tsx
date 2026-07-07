'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';

export function SearchBar() {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="w-full bg-black px-4 py-2">
      <div
        className={`flex items-center gap-3 bg-gray-900 rounded-xl px-3 py-2.5 transition-all duration-300 ${
          isFocused ? 'border border-gray-600 ring-2 ring-orange-500/20' : 'border border-gray-800'
        }`}
      >
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Search your counters..."
          className="search-input bg-transparent flex-1 text-sm"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </div>
    </div>
  );
}
