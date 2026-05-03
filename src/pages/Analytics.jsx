import TrendChart from '../components/analytics/TrendChart';
import StatsBreakdown from '../components/analytics/StatsBreakdown';

const summaryCards = [
  { label: '平均在籍期間', value: '14.2ヶ月', sub: '全患者平均' },
  { label: '予約充足率', value: '87%', sub: '今月実績' },
  { label: 'リハビリ比率', value: '32%', sub: '全予約中' },
  { label: '緊急対応件数', value: '3件', sub: '今月' },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{c.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrendChart />
        <StatsBreakdown />
      </div>
    </div>
  );
}
