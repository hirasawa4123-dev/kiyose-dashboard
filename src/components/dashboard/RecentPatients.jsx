import { patients } from '../../data/mockData';

const statusColor = {
  '安定': 'bg-green-100 text-green-700',
  '要注意': 'bg-yellow-100 text-yellow-700',
  '緊急': 'bg-red-100 text-red-700',
};

export default function RecentPatients() {
  const recent = patients.slice(0, 5);
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-4">最近の患者</h2>
      <div className="space-y-3">
        {recent.map((p) => (
          <div key={p.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-700 shrink-0">
                {p.name[0]}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{p.name}</p>
                <p className="text-xs text-gray-500">{p.careLevel} · {p.lastVisit}</p>
              </div>
            </div>
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[p.status]}`}>
              {p.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
