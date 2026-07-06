import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
}

const colorMap: Record<string, string> = {
  blue: 'bg-blue-600/10 text-blue-500 border-blue-600/20',
  green: 'bg-green-600/10 text-green-500 border-green-600/20',
  yellow: 'bg-yellow-600/10 text-yellow-500 border-yellow-600/20',
  red: 'bg-red-600/10 text-red-500 border-red-600/20',
  purple: 'bg-purple-600/10 text-purple-500 border-purple-600/20',
  orange: 'bg-orange-600/10 text-orange-500 border-orange-600/20',
};

export function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className={`p-6 rounded-lg border ${colorMap[color] || colorMap.blue}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-80">{title}</p>
          <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
        <div className="p-3 rounded-lg bg-black/20">
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}
