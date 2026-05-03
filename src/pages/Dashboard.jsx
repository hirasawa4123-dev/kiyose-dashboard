import { Users, Calendar, UserCheck, FileText } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import WeeklyChart from '../components/dashboard/WeeklyChart';
import RecentPatients from '../components/dashboard/RecentPatients';
import UpcomingAppts from '../components/dashboard/UpcomingAppts';
import { stats } from '../data/mockData';

const cards = [
  { icon: Users, label: '総患者数', value: stats.totalPatients, change: 5, color: 'bg-blue-600' },
  { icon: Calendar, label: '本日の予約', value: stats.todayAppointments, change: -2, color: 'bg-purple-500' },
  { icon: UserCheck, label: 'スタッフ在籍', value: stats.activeStaff, change: 0, color: 'bg-emerald-500' },
  { icon: FileText, label: '未処理報告', value: stats.pendingReports, change: 8, color: 'bg-orange-400' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => (
          <StatsCard key={c.label} {...c} />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeeklyChart />
        <UpcomingAppts />
      </div>
      <RecentPatients />
    </div>
  );
}
