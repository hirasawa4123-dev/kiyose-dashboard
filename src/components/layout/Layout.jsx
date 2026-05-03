import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const titles = {
  '/': '概要ダッシュボード',
  '/patients': '患者管理',
  '/appointments': '予約管理',
  '/analytics': '分析・レポート',
};

export default function Layout({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={titles[pathname] || 'ダッシュボード'} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
