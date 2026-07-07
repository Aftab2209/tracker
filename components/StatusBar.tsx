import { Signal, Wifi, Battery } from 'lucide-react';

export function StatusBar() {
  return (
    <div className="w-full bg-black px-6 py-2 flex items-center justify-between border-b border-gray-900">
      {/* Time */}
      <span className="text-white font-semibold text-sm">9:41</span>

      {/* Right icons */}
      <div className="flex items-center gap-1">
        <Signal size={16} className="text-white" />
        <Wifi size={16} className="text-white" />
        <Battery size={16} className="text-white" />
      </div>
    </div>
  );
}
