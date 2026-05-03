import { Clock, User } from 'lucide-react';
import { appointments } from '../../data/mockData';

const typeColor = {
  '定期診察': 'bg-blue-50 text-blue-700 border border-blue-200',
  'リハビリ': 'bg-purple-50 text-purple-700 border border-purple-200',
  '緊急診察': 'bg-red-50 text-red-700 border border-red-200',
  '栄養相談': 'bg-green-50 text-green-700 border border-green-200',
};

const statusColor = {
  '確定': 'bg-green-100 text-green-700',
  '保留': 'bg-yellow-100 text-yellow-700',
};

const dateLabels = {
  '2026-05-04': '5月4日（月）',
  '2026-05-05': '5月5日（火）',
  '2026-05-06': '5月6日（水）',
  '2026-05-07': '5月7日（木）',
};

export default function AppointmentList() {
  const grouped = appointments.reduce((acc, a) => {
    acc[a.date] = acc[a.date] ? [...acc[a.date], a] : [a];
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([date, appts]) => (
        <div key={date}>
          <h3 className="text-sm font-semibold text-gray-500 mb-3">
            {dateLabels[date] || date}
          </h3>
          <div className="bg-white rounded-xl shadow-sm divide-y divide-gray-100">
            {appts.map((a) => (
              <div key={a.id} className="flex items-center gap-4 px-5 py-4">
                <div className="flex items-center gap-1.5 text-gray-500 w-14 shrink-0">
                  <Clock size={14} />
                  <span className="text-sm font-medium">{a.time}</span>
                </div>
                <div className={`px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 ${typeColor[a.type]}`}>
                  {a.type}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{a.patientName}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                    <User size={11} />
                    <span>{a.doctor}</span>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${statusColor[a.status]}`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
