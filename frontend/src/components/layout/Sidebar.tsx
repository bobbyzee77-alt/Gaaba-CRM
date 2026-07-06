'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Users, ShoppingBag, Package, 
  FileText, Factory, Truck, BarChart3, Calendar,
  Settings, LogOut 
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Users, label: 'Leads', href: '/leads' },
  { icon: Users, label: 'Customers', href: '/customers' },
  { icon: Package, label: 'Products', href: '/products' },
  { icon: FileText, label: 'Quotations', href: '/quotations' },
  { icon: ShoppingBag, label: 'Orders', href: '/orders' },
  { icon: Factory, label: 'Production', href: '/production' },
  { icon: Truck, label: 'Shipping', href: '/shipping' },
  { icon: BarChart3, label: 'Reports', href: '/reports' },
  { icon: Calendar, label: 'Calendar', href: '/calendar' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 h-screen flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-2xl font-bold text-white">
          GAABA <span className="text-red-600">SPORT</span>
        </h1>
        <p className="text-xs text-zinc-500 mt-1">CRM System</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                isActive 
                  ? 'bg-red-600/10 text-red-500 border-r-2 border-red-600' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        {user && (
          <div className="px-4 py-2 mb-3">
            <p className="text-sm text-white font-medium">{user.firstName} {user.lastName}</p>
            <p className="text-xs text-zinc-500">{user.role}</p>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-6 py-3 text-sm text-zinc-400 hover:text-red-500 transition-colors w-full"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
