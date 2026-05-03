import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { monthlyTrend } from '../../data/mockData';

export default function TrendChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-4">患者数推移（過去6ヶ月）</h2>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={monthlyTrend}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 13 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 13 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="patients"
            stroke="#2563eb"
            strokeWidth={2}
            dot={{ r: 4 }}
            name="総患者数"
          />
          <Line
            type="monotone"
            dataKey="newPatients"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ r: 4 }}
            name="新規患者"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
