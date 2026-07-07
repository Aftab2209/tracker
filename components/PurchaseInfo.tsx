import { Calendar, Tag, Headphones, Shield, CheckCircle, ChevronRight } from 'lucide-react';

interface InfoItem {
  icon: React.ReactNode;
  label: string;
  value: string;
}

interface PurchaseInfoProps {
  purchaseDate: string;
  purchasePrice: number;
  category: string;
  warranty: string;
  status: string;
  currency?: string;
}

export function PurchaseInfo({
  purchaseDate = '12 Jul 2024',
  purchasePrice = 24990,
  category = 'Headphones',
  warranty = '2 Years',
  status = 'Active',
  currency = '₹',
}: PurchaseInfoProps) {
  const items: InfoItem[] = [
    {
      icon: <Calendar className="w-5 h-5" />,
      label: 'Purchase Date',
      value: purchaseDate,
    },
    {
      icon: <Tag className="w-5 h-5" />,
      label: 'Purchase Price',
      value: `${currency}${purchasePrice.toLocaleString()}`,
    },
    {
      icon: <Headphones className="w-5 h-5" />,
      label: 'Category',
      value: category,
    },
    {
      icon: <Shield className="w-5 h-5" />,
      label: 'Warranty',
      value: warranty,
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      label: 'Status',
      value: status,
    },
  ];

  return (
    <div className="mb-4">
      {/* Section Header */}
      <div className="px-6 mb-4">
        <p className="text-xs font-bold text-gray-500 tracking-wider">PURCHASE INFORMATION</p>
      </div>

      {/* Info Items */}
      <div className="bg-gray-900 rounded-2xl overflow-hidden">
        {items.map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-between px-6 py-4 transition-all duration-200 active:bg-gray-800 ${
              index !== items.length - 1 ? 'border-b border-gray-800' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="text-orange-500 flex-shrink-0">{item.icon}</div>
              <span className="text-gray-400 text-sm">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white font-medium text-sm text-right">{item.value}</span>
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
