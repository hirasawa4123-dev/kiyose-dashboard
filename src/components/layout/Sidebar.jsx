import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, BarChart3, Heart } from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: '概要' },
  { to: '/patients', icon: Users, label: '患者管理' },
  { to: '/appointments', icon: Calendar, label: '予約管理' },
  { to: '/analytics', icon: BarChart3, label: '分析・レポート' },
];

export default function Sidebar() {
  return (
    <aside className="w-60 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Heart size={22} className="text-blue-600" />
          <span className="font-semibold text-gray-900 text-lg">きよせケア</span>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-700 text-xs font-semibold">管</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">管理者</p>
            <p className="text-xs text-gray-500">admin@kiyose.jp</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
