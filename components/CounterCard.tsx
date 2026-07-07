'use client';

import { useRouter } from 'next/navigation';

interface CounterCardProps {
  number: number;
  unit: string;
  title: string;
  startDate: string;
  bgColor: string;
  emoji: string;
  index?: number;
}

export function CounterCard({
  number,
  unit,
  title,
  startDate,
  bgColor,
  emoji,
  index = 0,
}: CounterCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/detail/${index}`);
  };

  return (
    <div
      onClick={handleClick}
      className="counter-card group relative h-40 cursor-pointer"
      style={{
        animationDelay: `${index * 50}ms`,
        backgroundColor: bgColor,
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Content */}
      <div className="counter-card-content">
        <div className="flex items-start justify-between">
          <div>
            <div className="counter-number text-white">{number}</div>
            <div className="counter-unit text-white/80 mt-1">{unit}</div>
          </div>

          {/* Emoji Icon */}
          <div className="text-xl filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
            {emoji}
          </div>
        </div>

        {/* Bottom info */}
        <div>
          <h3 className="text-white font-semibold text-sm">{title}</h3>
          <p className="text-white/60 text-xs mt-0.5">{startDate}</p>
        </div>
      </div>

      {/* Shine effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-700" />
      </div>
    </div>
  );
}
