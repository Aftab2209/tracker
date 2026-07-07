'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface AddCounterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd?: (counter: any) => void;
}

const EMOJI_OPTIONS = ['🍷', '🚬', '💨', '🍔', '🧘', '📚'];

export function AddCounterModal({ isOpen, onClose, onAdd }: AddCounterModalProps) {
  const [title, setTitle] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState(EMOJI_OPTIONS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd?.({ title, emoji: selectedEmoji });
      setTitle('');
      setSelectedEmoji(EMOJI_OPTIONS[0]);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-end z-50 animate-fade-in">
      <div className="w-full bg-gray-950 rounded-t-2xl px-4 py-4 space-y-3 max-w-md mx-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-white font-bold text-base">Add Counter</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Title Input */}
          <div>
            <label className="block text-gray-400 text-xs font-semibold mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Quit Smoking"
              className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:border-orange-500 focus:outline-none"
              autoFocus
            />
          </div>

          {/* Emoji Selector */}
          <div>
            <label className="block text-gray-400 text-xs font-semibold mb-2">Icon</label>
            <div className="flex gap-2">
              {EMOJI_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setSelectedEmoji(emoji)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition-all ${
                    selectedEmoji === emoji
                      ? 'bg-orange-500 ring-2 ring-orange-400'
                      : 'bg-gray-800 hover:bg-gray-700'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!title.trim()}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-lg py-2.5 text-sm transition-colors mt-4"
          >
            Create Counter
          </button>
        </form>
      </div>
    </div>
  );
}
