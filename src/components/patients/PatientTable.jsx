import { useState } from 'react';
import { Search } from 'lucide-react';
import { patients } from '../../data/mockData';

const statusColor = {
  '安定': 'bg-green-100 text-green-700',
  '要注意': 'bg-yellow-100 text-yellow-700',
  '緊急': 'bg-red-100 text-red-700',
};

const tabs = ['全員', '安定', '要注意', '緊急'];

export default function PatientTable() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('全員');

  const filtered = patients.filter((p) => {
    const matchSearch = p.name.includes(search) || p.careLevel.includes(search);
    const matchTab = activeTab === '全員' || p.status === activeTab;
    return matchSearch && matchTab;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-5 border-b border-gray-100 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-4 py-1.5 text-sm rounded-full font-medium transition-colors ${
                activeTab === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="名前・介護度で検索"
            className="pl-8 pr-4 py-2 text-sm bg-gray-100 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['患者名', '年齢', '介護度', 'ステータス', '担当医', '最終受診'].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5 font-medium text-gray-900">{p.name}</td>
                <td className="px-5 py-3.5 text-gray-600">{p.age}歳</td>
                <td className="px-5 py-3.5 text-gray-600">{p.careLevel}</td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor[p.status]}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-gray-600">{p.doctor}</td>
                <td className="px-5 py-3.5 text-gray-600">{p.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 py-10 text-sm">該当する患者が見つかりません</p>
        )}
      </div>
    </div>
  );
}
