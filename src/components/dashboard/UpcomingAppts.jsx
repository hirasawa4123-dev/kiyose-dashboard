import { Clock } from 'lucide-react';
import { appointments } from '../../data/mockData';

const typeColor = {
  '定期診察': 'bg-blue-50 text-blue-700',
  'リハビリ': 'bg-purple-50 text-purple-700',
  '緊急診察': 'bg-red-50 text-red-700',
  '栄養相談': 'bg-green-50 text-green-700',
};

export default function UpcomingAppts() {
  const today = appointments.filter((a) => a.date === '2026-05-04');
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-4">本日の予約</h2>
      <div className="space-y-3">
        {today.map((a) => (
          <div key={a.id} className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-gray-400 w-14 shrink-0">
              <Clock size={13} />
              <span className="text-xs font-medium">{a.time}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{a.patientName}</p>
              <p className="text-xs text-gray-500">{a.doctor}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${typeColor[a.type]}`}>
              {a.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
