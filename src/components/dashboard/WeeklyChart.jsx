import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { weeklyData } from '../../data/mockData';

export default function WeeklyChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-4">今週の予約数</h2>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={weeklyData} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="day" tick={{ fontSize: 13 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 13 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
            cursor={{ fill: '#f3f4f6' }}
          />
          <Bar dataKey="appointments" fill="#2563eb" radius={[4, 4, 0, 0]} name="予約数" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
