export default function StatsCard({ icon: Icon, label, value, change, color }) {
  const isPositive = change > 0;
  const isNeutral = change === 0;
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 flex items-start gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 truncate">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
        {isNeutral ? (
          <p className="text-xs mt-1 text-gray-400">変動なし</p>
        ) : (
          <p className={`text-xs mt-1 ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
            {isPositive ? '↑' : '↓'} {Math.abs(change)}% 先週比
          </p>
        )}
      </div>
    </div>
  );
}
